import express from "express";
import { uploadReview, getReviews } from "../controllers/reviewsController.js";
import upload from "../middleware/upload.js"; // ✅ USE THIS
import Review from "../models/Review.js";

const router = express.Router();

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