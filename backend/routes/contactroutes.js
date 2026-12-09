import express from "express";
import {
  sendContactMessage,
  getAllMessages,
  deleteMessage,
} from "../controller/contactcontroller.js";
import { protect, admin } from "../middlewares/authmiddleware.js";

const router = express.Router();

// Public: कोई भी मैसेज भेज सकता है
router.post("/", sendContactMessage);

// Admin Only: केवल लॉगिन किया हुआ एडमिन ही मैसेज देख और डिलीट कर सकता है
router.get("/contacts", protect, admin, getAllMessages);
router.delete("/contacts/:id", protect, admin, deleteMessage);

export default router;
