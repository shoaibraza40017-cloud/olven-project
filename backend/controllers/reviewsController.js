import redisClient from "../config/redis.js";
import Review from "../models/reviewModel.js";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

export const uploadReview = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "File not received",
      });
    }

    const { title, description, outfit } = req.body;

    // Upload video to Cloudinary
    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "video",
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await streamUpload();

    const newReview = await Review.create({
      video: result.secure_url,
      title,
      description,
      outfit,
    });

    // ✅ Clear Redis Cache
    await redisClient.del("reviews:list");

    console.log("🗑️ Reviews Cache Cleared");

    res.status(201).json({
      success: true,
      message: "Review uploaded successfully",
      data: newReview,
    });

  } catch (err) {
    console.error("❌ Upload Error:", err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const getReviews = async (req, res) => {
  try {

    const cacheKey = "reviews:list";

    // Check Redis Cache
    const cachedReviews = await redisClient.get(cacheKey);

    if (cachedReviews) {
      console.log("✅ Reviews served from Redis");

      return res.json(JSON.parse(cachedReviews));
    }

    console.log("📦 Reviews served from MongoDB");

    const reviews = await Review.find().sort({ createdAt: -1 });

    // Cache for 2 Days
    await redisClient.set(
      cacheKey,
      JSON.stringify(reviews),
      {
        EX: 60 * 60 * 24 * 2, // 2 Days
      }
    );

    res.json(reviews);

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};




// export const uploadReview = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({
//         success: false,
//         error: "File not received",
//       });
//     }

//     const { title, description, outfit } = req.body;

//     // 🔥 STREAM upload (no disk)
//     const streamUpload = () =>
//       new Promise((resolve, reject) => {
//         const stream = cloudinary.uploader.upload_stream(
//           { resource_type: "video" },
//           (error, result) => {
//             if (result) resolve(result);
//             else reject(error);
//           }
//         );

//         streamifier.createReadStream(req.file.buffer).pipe(stream);
//       });

//     const result = await streamUpload();

//     console.log("Cloudinary Upload:", result.secure_url);

//     const newReview = await Review.create({
//       video: result.secure_url,
//       title,
//       description,
//       outfit,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Review uploaded successfully",
//       data: newReview,
//     });
//   } catch (err) {
//     console.log("❌ Upload Error:", err);
//     res.status(500).json({
//       success: false,
//       error: err.message,
//     });
//   }
// };

// export const getReviews = async (req, res) => {
//   try {
//     const reviews = await Review.find().sort({ createdAt: -1 });
//     res.json(reviews);
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       error: err.message,
//     });
//   }
// };