import express from "express";
import { protect, admin } from "../middlewares/authmiddleware.js";
import {
  getAllManuscripts,
  updateManuscriptStatus,
  deleteManuscript,
  getAdminDashboardStats,
} from "../controller/manuscriptcontroller.js";

const router = express.Router();

router.use(protect, admin);

router.get("/dashboard-stats", getAdminDashboardStats);
router.get("/manuscripts", getAllManuscripts);
router.patch("/manuscripts/:id", updateManuscriptStatus);
router.delete("/manuscripts/:id", deleteManuscript);

export default router;
