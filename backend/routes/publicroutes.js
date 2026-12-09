import express from "express";
import { upload } from "../middlewares/uploadmiddleware.js";
import {
  submitManuscript,
  trackManuscript,
  reuploadManuscript,
} from "../controller/manuscriptcontroller.js";

const router = express.Router();

router.post("/manuscripts", upload.array("files", 10), submitManuscript);
router.get("/manuscripts/track/:trackingId", trackManuscript);
router.put("/manuscripts/reupload/:trackingId", upload.array("files", 10), reuploadManuscript);

export default router;
