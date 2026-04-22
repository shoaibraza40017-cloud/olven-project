import express from "express";
import { uploadReview, getReviews } from "../controllers/reviewsController.js";
import multer from "multer";
import Review from "../models/Review.js"; // ✅ ADD THIS

const router = express.Router();

// 📁 Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// 👉 Routes
router.post("/upload", upload.single("video"), uploadReview);
router.get("/", getReviews);

// 👉 DELETE REVIEW
router.delete("/:id", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Review deleted",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;