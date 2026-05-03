import express from "express";
import upload from "../middleware/upload.js"; // already working in your project
import {
  uploadMedia,
  getMedia,
  deleteMedia,
  updateMedia,
} from "../controllers/mediaController.js";

const router = express.Router();

/* CRUD */
router.post("/upload", upload.single("file"), uploadMedia);
router.get("/", getMedia);
router.delete("/:id", deleteMedia);
router.put("/:id", upload.single("file"), updateMedia);

export default router;