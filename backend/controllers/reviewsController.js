import Review from "../models/Review.js";
import {v2 as cloudinary} from 'cloudinary'

// 👉 Upload Review
export const uploadReview = async (req, res) => {
  try {
    // 🔥 DEBUG START
    // console.log("========== UPLOAD START ==========");
    // console.log("REQ.FILE:", req.file);
    // console.log("REQ.BODY:", req.body);
    // console.log("Cloudinary Object:", cloudinary);
    // console.log("Cloudinary Uploader:", cloudinary?.uploader);
    // console.log("=================================");

    // ❌ अगर file नहीं आया
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "File not received (req.file undefined)",
      });
    }

    // ❌ अगर uploader undefined है
    if (!cloudinary || !cloudinary.uploader) {
      return res.status(500).json({
        success: false,
        error: "Cloudinary uploader not configured properly",
      });
    }

    const { title, description, outfit } = req.body;

    // 🔥 Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "video",
    });

    console.log("Cloudinary Upload Result:", result);

    // 🔥 Save in DB
    const newReview = new Review({
      video: result.secure_url,
      title,
      description,
      outfit,
    });

    await newReview.save();

    console.log("Saved Review:", newReview);

    res.status(201).json({
      success: true,
      message: "Review uploaded successfully",
      data: newReview,
    });

  } catch (err) {
    console.log("❌ UPLOAD ERROR FULL:", err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// 👉 Get Reviews
export const getReviews = async (req, res) => {
  try {
    console.log("Fetching Reviews...");

    const reviews = await Review.find().sort({ createdAt: -1 });

    console.log("Reviews Count:", reviews.length);

    res.json(reviews);

  } catch (err) {
    console.log("❌ GET REVIEWS ERROR:", err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};