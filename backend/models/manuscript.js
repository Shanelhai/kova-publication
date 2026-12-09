import mongoose from "mongoose";

const manuscriptSchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      unique: true,
    },
    authorName: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    paperTitle: {
      type: String,
      required: [true, "Paper title is required"],
    },
    subjectArea: {
      type: String,
      required: true,
    },
    serviceType: {
      type: String,
      enum: [
        "Article & Thesis Writing",
        "Article Publication",
        "Conference Support",
        "Article Editing & Proofreading",
        "Plagiarism Removal Support",
        "Patent Support",
      ],
      default: "Article Publication",
    },
    files: [
      {
        fileUrl: { type: String, required: true },
        publicId: { type: String, required: true },
        resourceType: { type: String, default: "raw" },
        originalName: { type: String },
      },
    ],
    status: {
      type: String,
      enum: [
        "Submitted",
        "Plagiarism Check",
        "Under Review",
        "Accepted",
        "Published",
        "Rejected",
      ],
      default: "Submitted",
    },
    adminRemarks: {
      type: String,
      default: "Your manuscript has been received and is queued for initial screening.",
    },
  },
  { timestamps: true }
);

manuscriptSchema.pre("save", async function () {
  if (!this.trackingId) {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    this.trackingId = `KP-${year}-${randomNum}`;
  }
});

const Manuscript = mongoose.model("Manuscript", manuscriptSchema);
export default Manuscript;
