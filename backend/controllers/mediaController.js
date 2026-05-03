import Media from "../models/Media.js";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

/* ================= UPLOAD ================= */
export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "File not received",
      });
    }

    const { title } = req.body; // 🔥 ADD THIS

    const isVideo = req.file.mimetype.startsWith("video");

    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: isVideo ? "video" : "image",
            folder: "media_uploads",
          },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await streamUpload();

    const media = await Media.create({
      url: result.secure_url,
      public_id: result.public_id,
      type: isVideo ? "video" : "image",
      title: title || "New Drop", // 🔥 ADD THIS
    });

    res.status(201).json({
      success: true,
      data: media,
    });
  } catch (err) {
    console.log("❌ Upload Error:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

/* ================= GET ALL ================= */
export const getMedia = async (req, res) => {
  try {
    const media = await Media.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: media,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

/* ================= DELETE ================= */
export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    const media = await Media.findById(id);
    if (!media) {
      return res.status(404).json({ error: "Media not found" });
    }

    await cloudinary.uploader.destroy(media.public_id, {
      resource_type: "auto",
    });

    await Media.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

/* ================= UPDATE ================= */
export const updateMedia = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({
        error: "File required",
      });
    }

    const oldMedia = await Media.findById(id);

    if (!oldMedia) {
      return res.status(404).json({
        error: "Media not found",
      });
    }

    const isVideo = req.file.mimetype.startsWith("video");

    // 🔥 delete old file
    await cloudinary.uploader.destroy(oldMedia.public_id, {
      resource_type: "auto",
    });

    // 🔥 upload new file
    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: isVideo ? "video" : "image",
            folder: "media_uploads",
          },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await streamUpload();

    const updated = await Media.findByIdAndUpdate(
      id,
      {
        url: result.secure_url,
        public_id: result.public_id,
        type: isVideo ? "video" : "image",
      },
      { new: true }
    );

    res.json({
      success: true,
      data: updated,
    });
  } catch (err) {
    console.log("❌ Update Error:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};