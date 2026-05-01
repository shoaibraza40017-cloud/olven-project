import express from "express";
import multer from "multer";
import HeroBanners from "../models/bannerModel.js";
// import cloudinary  from "../config/cloudinary.js"
const router = express.Router();
import { v2 as cloudinary } from "cloudinary";

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/hero/arif", upload.single("image"), async (req, res) => {
  try {

    const { title, subtitle, sequence } = req.body;
    const seq = Number(sequence);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const base64Image =
      `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(base64Image, {
      folder: "hero-bannerss",
    });

    await HeroBanners.updateOne(
      { sequence: seq },
      {
        $set: {
          image: result.secure_url,
          title,
          subtitle,
          sequence: seq,
          isActive: true
        },
      },
      { upsert: true }
    );

    res.json({
      success: true,
      message: "Hero banners updated successfully"
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

router.get("/hero/arif", async (req, res) => {
  try {
    const heroes = await HeroBanners.find({})
      .sort({ sequence: 1 });

    res.json({
      success: true,
      heroes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

router.patch("/hero/arif/toggle/:sequence", async (req, res) => {
  try {
    const seq = parseInt(req.params.sequence);

    const hero = await HeroBanners.findOne({ sequence: seq });

    if (!hero) {
      return res.status(404).json({
        success: false,
        message: "Hero not found",
      });
    }

    hero.isActive = !hero.isActive;
    await hero.save();

    res.json({
      success: true,
      message: `Hero ${hero.isActive ? "Enabled" : "Disabled"}`,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

router.delete("/hero/arif/:sequence", async (req, res) => {
  try {
    const seq = parseInt(req.params.sequence);

    const hero = await HeroBanners.findOne({ sequence: seq });

    if (!hero) {
      return res.status(404).json({
        success: false,
        message: "Hero not found",
      });
    }

    if (hero.image) {
      const publicId = hero.image.split("/").pop().split(".")[0];

      await cloudinary.uploader.destroy(
        `hero-bannerss/${publicId}`
      );
    }

    await HeroBanners.deleteOne({ sequence: seq });

    res.json({
      success: true,
      message: "Hero banners deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;