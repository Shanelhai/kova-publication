import nodemailer from "nodemailer";
import dotenv from "dotenv";
import ContactMessage from "../models/contact.js";
import Usermodels from "../models/user.js";

dotenv.config();

export const sendContactMessage = async (req, res) => {
  const { name, email, message, userId } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    // 1. पहले MongoDB में मैसेज सुरक्षित सेव करें
    const newMessage = new ContactMessage({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      userId: userId || null,
    });
    await newMessage.save();

    if (userId) {
      const user = await Usermodels.findById(userId);
      if (user) {
        if (!user.messages) user.messages = [];
        user.messages.push({ message, createdAt: new Date() });
        await user.save();
      }
    }

    // 2. Gmail से नोटिफिकेशन भेजें (EMAIL_USER या GMAIL_USER दोनों सपोर्ट के साथ)
    const smtpUser = (process.env.EMAIL_USER || process.env.GMAIL_USER || "").trim();
    const smtpPass = (process.env.EMAIL_PASS || process.env.GMAIL_PASS || "").replace(/\s+/g, "");

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"Kova Publication" <${smtpUser}>`,
        replyTo: email,
        to: smtpUser,
        subject: `Contact Form Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      };

      await transporter.sendMail(mailOptions);
    }

    return res.status(200).json({ message: "Message sent successfully ✅" });
  } catch (err) {
    console.error("Contact Error:", err);
    return res.status(500).json({ error: err.message || "Failed to send message ❌" });
  }
};

// [ADMIN] सभी Contact Messages की लिस्ट लाना
export const getAllMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (err) {
    console.error("Get Messages Error:", err);
    return res.status(500).json({ success: false, error: "Failed to fetch messages" });
  }
};

// [ADMIN] किसी मैसेज को डिलीट करना
export const deleteMessage = async (req, res) => {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: "Message not found" });
    }
    return res.status(200).json({ success: true, message: "Message deleted successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Failed to delete message" });
  }
};
