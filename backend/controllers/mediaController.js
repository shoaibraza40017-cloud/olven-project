import Media from "../models/Media.js";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import redisClient from "../config/redis.js";

export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File not received",
      });
    }

    const { title, section = "latest" } = req.body;

    const isVideo = req.file.mimetype.startsWith("video");

    // Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: isVideo ? "video" : "image",
          folder: "media_uploads",
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    // Save in MongoDB
    const media = await Media.create({
      url: uploadResult.secure_url,
      public_id: uploadResult.public_id,
      type: isVideo ? "video" : "image",
      title: title || "New Drop",
      section,
    });

    // ============================
    // Reset Redis Cache
    // ============================

    // Remove only media cache (Recommended)
    await redisClient.del("media:list");

    // If you want to clear all Redis cache while testing,
    // uncomment the next line and comment the above line.
    // await redisClient.flushDb();

    console.log("🧹 Redis cache cleared");

    return res.status(201).json({
      success: true,
      message: "Media uploaded successfully",
      data: media,
    });
  } catch (err) {
    console.error("❌ Upload Media Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to upload media",
      error: err.message,
    });
  }
};

export const getMedia = async (req, res) => {
  try {
    const cacheKey = "media:list";

    // Check Redis Cache
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log("✅ Media served from Redis");

      return res.status(200).json(JSON.parse(cachedData));
    }

    console.log("📦 Media served from MongoDB");

    const media = await Media.find().sort({ createdAt: -1 });

    const response = {
      success: true,
      source: "mongodb",
      data: media,
    };

    // Store in Redis for 2 Days
    await redisClient.set(
      cacheKey,
      JSON.stringify(response),
      {
        EX: 60 * 60 * 24 * 2,
      }
    );

    console.log("💾 Media cached in Redis");

    return res.status(200).json(response);
  } catch (err) {
    console.error("❌ Get Media Error:", err);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    const media = await Media.findById(id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found",
      });
    }

    // Delete from Cloudinary
    if (media.type === "video") {
      await cloudinary.uploader.destroy(media.public_id, {
        resource_type: "video",
      });
    } else {
      await cloudinary.uploader.destroy(media.public_id);
    }

    // Delete from MongoDB
    await Media.findByIdAndDelete(id);

    // Reset Redis Cache
    await redisClient.del("media:list");

    console.log("🗑️ Media deleted");
    console.log("🧹 Redis cache cleared");

    return res.status(200).json({
      success: true,
      message: "Media deleted successfully",
    });
  } catch (err) {
    console.error("❌ Delete Media Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to delete media",
      error: err.message,
    });
  }
};

export const updateMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, section } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File is required",
      });
    }

    const media = await Media.findById(id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found",
      });
    }

    // Delete old file from Cloudinary
    if (media.type === "video") {
      await cloudinary.uploader.destroy(media.public_id, {
        resource_type: "video",
      });
    } else {
      await cloudinary.uploader.destroy(media.public_id);
    }

    const isVideo = req.file.mimetype.startsWith("video");

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: isVideo ? "video" : "image",
          folder: "media_uploads",
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    const updatedMedia = await Media.findByIdAndUpdate(
      id,
      {
        url: uploadResult.secure_url,
        public_id: uploadResult.public_id,
        type: isVideo ? "video" : "image",
        ...(title !== undefined && { title }),
        ...(section !== undefined && { section }),
      },
      { new: true }
    );

    // Reset Redis Cache
    await redisClient.del("media:list");

    console.log("♻️ Media updated");
    console.log("🧹 Redis cache cleared");

    return res.status(200).json({
      success: true,
      message: "Media updated successfully",
      data: updatedMedia,
    });
  } catch (err) {
    console.error("❌ Update Media Error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to update media",
      error: err.message,
    });
  }
};
