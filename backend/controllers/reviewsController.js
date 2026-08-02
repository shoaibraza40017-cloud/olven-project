import redisClient from "../config/redis.js";
import VideoReview from "../models/videoReviewModel.js";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

export const uploadReview = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Video file is required",
      });
    }

    const { title, description, outfit } = req.body;

    // Upload to Cloudinary
    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "video",
            folder: "reviews",
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await streamUpload();

    // Save in MongoDB
    const review = await VideoReview.create({
      video: result.secure_url,
      title: title || "",
      description: description || "",
      outfit: outfit || "",
    });

    // Clear Redis Cache
    await redisClient.del("reviews:list");

    console.log("🧹 Reviews cache cleared");

    return res.status(201).json({
      success: true,
      message: "Review uploaded successfully",
      data: review,
    });
  } catch (err) {
    console.error("Upload Review Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to upload review",
      error: err.message,
    });
  }
};

export const getReviews = async (req, res) => {
  try {
    const cacheKey = "reviews:list";

    // Check Redis
    const cachedReviews = await redisClient.get(cacheKey);

    if (cachedReviews) {
      console.log("✅ Reviews served from Redis");
      return res.json(JSON.parse(cachedReviews));
    }

    console.log("📦 Reviews served from MongoDB");

    const reviews = await VideoReview.find().sort({
      createdAt: -1,
    });

    // Cache Data
    await redisClient.set(
      cacheKey,
      JSON.stringify(reviews),
      {
        EX: 60 * 60 * 24 * 2,
      }
    );

    return res.json(reviews);
  } catch (err) {
    console.error("Get Reviews Error:", err);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await VideoReview.findById(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    await VideoReview.findByIdAndDelete(id);

    // Clear Redis Cache
    await redisClient.del("reviews:list");

    console.log("🗑️ Review deleted");
    console.log("🧹 Reviews cache cleared");

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (err) {
    console.error("Delete Review Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to delete review",
      error: err.message,
    });
  }
};