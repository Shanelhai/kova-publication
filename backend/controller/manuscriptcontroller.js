import path from "path";
import Manuscript from "../models/manuscript.js";
import ContactMessage from "../models/contact.js";
import User from "../models/user.js";
import {
  uploadBufferToCloudinary,
  deleteCloudinaryAsset,
} from "../config/cloudinary.js";

const escapeRegex = (str = "") => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildCloudinaryFileMeta = (file) => {
  const isImage = /^image\//.test(file.mimetype);
  const resourceType = isImage ? "image" : "raw";
  const ext = path.extname(file.originalname).toLowerCase();
  const baseName = path
    .basename(file.originalname, ext)
    .replace(/[^a-zA-Z0-9_-]/g, "_");
  const publicId = `${Date.now()}-${Math.round(Math.random() * 1e4)}-${baseName}${!isImage ? ext : ""}`;
  const folder = isImage
    ? "kova-publication/images"
    : "kova-publication/manuscripts";

  return { resourceType, publicId, folder };
};

// एक साथ कई फाइलों को Cloudinary पर अपलोड करने का हेल्पर फंक्शन
const uploadMultipleFiles = async (filesArray) => {
  return Promise.all(
    filesArray.map(async (file) => {
      const { resourceType, publicId, folder } = buildCloudinaryFileMeta(file);
      const cloudResult = await uploadBufferToCloudinary(file.buffer, {
        folder,
        resourceType,
        publicId,
      });
      return {
        fileUrl: cloudResult.secure_url,
        publicId: cloudResult.public_id,
        resourceType,
        originalName: file.originalname,
      };
    })
  );
};

// 1. [PUBLIC] नया Manuscript सबमिट करना (Multiple Files सपोर्ट के साथ)
export const submitManuscript = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least one file (PDF/DOC/DOCX or image).",
      });
    }

    const { authorName, email, phone, paperTitle, subjectArea, serviceType } = req.body;

    if (
      !authorName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !paperTitle?.trim() ||
      !subjectArea?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Author name, email, phone, paper title, and subject area are required.",
      });
    }

    const uploadedFiles = await uploadMultipleFiles(req.files);

    const newManuscript = await Manuscript.create({
      authorName: authorName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      paperTitle: paperTitle.trim(),
      subjectArea: subjectArea.trim(),
      ...(serviceType ? { serviceType: serviceType.trim() } : {}),
      files: uploadedFiles,
    });

    return res.status(201).json({
      success: true,
      message: "Manuscript submitted successfully!",
      trackingId: newManuscript.trackingId,
      data: newManuscript,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit manuscript.",
    });
  }
};

// 2. [PUBLIC] Tracking ID से लाइव स्टेटस चेक करना
export const trackManuscript = async (req, res) => {
  try {
    const cleanedId = req.params.trackingId?.trim().toUpperCase();
    if (!cleanedId) {
      return res.status(400).json({
        success: false,
        message: "Tracking ID is required.",
      });
    }

    const manuscript = await Manuscript.findOne({ trackingId: cleanedId }).select(
      "trackingId authorName paperTitle subjectArea serviceType files status adminRemarks createdAt updatedAt"
    );

    if (!manuscript) {
      return res.status(404).json({
        success: false,
        message: "Invalid Tracking ID. Please check and try again.",
      });
    }

    return res.status(200).json({
      success: true,
      data: manuscript,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to track manuscript.",
    });
  }
};

// 3. [PUBLIC] पुरानी फाइलें डिलीट करके नई फाइलें और जानकारी अपडेट करना
export const reuploadManuscript = async (req, res) => {
  try {
    const cleanedId = req.params.trackingId?.trim().toUpperCase();
    const { email, authorName, phone, paperTitle, subjectArea, serviceType } = req.body;

    if (!cleanedId || !email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Tracking ID and registered email are required for verification.",
      });
    }

    const manuscript = await Manuscript.findOne({
      trackingId: cleanedId,
      email: email.trim().toLowerCase(),
    });

    if (!manuscript) {
      return res.status(404).json({
        success: false,
        message: "No record found matching this Tracking ID and Email.",
      });
    }

    // अगर नई फाइलें अपलोड की गई हैं, तो पहले पुरानी सारी फाइलें Cloudinary से डिलीट करें
    if (req.files && req.files.length > 0) {
      if (manuscript.files && manuscript.files.length > 0) {
        await Promise.all(
          manuscript.files.map((f) =>
            deleteCloudinaryAsset(f.publicId, f.resourceType || "raw")
          )
        );
      }

      const newUploadedFiles = await uploadMultipleFiles(req.files);
      manuscript.files = newUploadedFiles;
    }

    // बाकी जानकारी अगर भेजी गई हो तो अपडेट करें
    if (authorName?.trim()) manuscript.authorName = authorName.trim();
    if (phone?.trim()) manuscript.phone = phone.trim();
    if (paperTitle?.trim()) manuscript.paperTitle = paperTitle.trim();
    if (subjectArea?.trim()) manuscript.subjectArea = subjectArea.trim();
    if (serviceType?.trim()) manuscript.serviceType = serviceType.trim();

    manuscript.adminRemarks = "Updated files/details received from author. Queued for review.";
    await manuscript.save();

    return res.status(200).json({
      success: true,
      message: "Old files removed and manuscript updated successfully!",
      data: manuscript,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update manuscript.",
    });
  }
};

// 4. [ADMIN] सभी Manuscripts लाना (Search & Filter के साथ)
export const getAllManuscripts = async (req, res) => {
  try {
    const { status, search } = req.query;
    const query = {};

    if (status && status.trim()) {
      const statusArray = status
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (statusArray.length > 0) {
        query.status = { $in: statusArray };
      }
    }

    if (search && search.trim()) {
      const safeRegex = new RegExp(escapeRegex(search.trim()), "i");
      query.$or = [
        { trackingId: safeRegex },
        { authorName: safeRegex },
        { paperTitle: safeRegex },
      ];
    }

    const manuscripts = await Manuscript.find(query).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: manuscripts.length,
      data: manuscripts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch manuscripts.",
    });
  }
};

// 5. [ADMIN] स्टेटस और रिमार्क्स अपडेट करना
export const updateManuscriptStatus = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    const updatePayload = {};

    if (typeof status === "string" && status.trim()) {
      updatePayload.status = status.trim();
    }
    if (typeof adminRemarks === "string") {
      updatePayload.adminRemarks = adminRemarks.trim();
    }

    if (Object.keys(updatePayload).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide status or adminRemarks to update.",
      });
    }

    const updated = await Manuscript.findByIdAndUpdate(
      req.params.id,
      updatePayload,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Manuscript not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Status updated successfully.",
      data: updated,
    });
  } catch (error) {
    const statusCode =
      error.name === "CastError" || error.name === "ValidationError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to update manuscript status.",
    });
  }
};

// 6. [ADMIN] पूरा Manuscript और उसकी Cloudinary फाइलें डिलीट करना
export const deleteManuscript = async (req, res) => {
  try {
    const manuscript = await Manuscript.findById(req.params.id);
    if (!manuscript) {
      return res.status(404).json({
        success: false,
        message: "Manuscript not found.",
      });
    }

    if (manuscript.files && manuscript.files.length > 0) {
      await Promise.all(
        manuscript.files.map((f) =>
          deleteCloudinaryAsset(f.publicId, f.resourceType || "raw")
        )
      );
    }

    await manuscript.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Manuscript and all its files deleted from Cloudinary.",
    });
  } catch (error) {
    const statusCode = error.name === "CastError" ? 400 : 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to delete manuscript.",
    });
  }
};

// 7. [ADMIN] Dashboard Overview के 4 मुख्य Stats लाना
export const getAdminDashboardStats = async (req, res) => {
  try {
    const [
      totalManuscripts,
      pendingReview,
      publishedOrAccepted,
      contactMessagesCount,
      totalUsers,
    ] = await Promise.all([
      Manuscript.countDocuments(),
      Manuscript.countDocuments({
        status: { $in: ["Submitted", "Plagiarism Check", "Under Review"] },
      }),
      Manuscript.countDocuments({
        status: { $in: ["Accepted", "Published"] },
      }),
      ContactMessage.countDocuments(),
      User.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalManuscripts,
        pendingReview,
        publishedOrAccepted,
        contactMessages: contactMessagesCount,
        totalUsers,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch dashboard stats.",
    });
  }
};
