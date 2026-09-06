import express from "express";
import upload from "../middleware/upload.js"; // already working in your project
import {
  uploadMedia,
  getMedia,
  deleteMedia,
  updateMedia,
} from "../controllers/mediaController.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

/* CRUD */
router.post("/upload", adminAuth, upload.single("file"), uploadMedia);
router.get("/", getMedia);
router.delete("/:id", adminAuth, deleteMedia);
router.put("/:id", adminAuth, upload.single("file"), updateMedia);

export default router;