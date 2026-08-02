import express from "express";
import { uploadReview, getReviews, deleteReview } from "../controllers/reviewsController.js";
import upload from "../middleware/upload.js"; // 
import Review from "../models/Review.js";
import redisClient from "../config/redis.js";

const router = express.Router();

router.post("/upload", upload.single("video"), uploadReview);
router.get("/", getReviews);
router.delete("/:id", deleteReview);

export default router;
