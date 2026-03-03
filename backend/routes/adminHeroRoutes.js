import express from "express";
import multer from "multer";
import HeroBanner from "../models/HeroBanner.js";
// import cloudinary  from "../config/cloudinary.js"
const router = express.Router();
import { v2 as cloudinary } from "cloudinary";

const storage = multer.memoryStorage();
const upload = multer({ storage });

/* =============================
   POST - Upload / Update Hero
============================= */
router.post("/hero", upload.single("image"), async (req, res) => {
  try {
    const { title, subtitle, sequence } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    // 🔥 Convert buffer to base64
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    // 🔥 Upload directly (NO upload_stream)
    const result = await cloudinary.uploader.upload(base64Image, {
      folder: "hero-banners",
    });

    await HeroBanner.updateOne(
      { sequence },
      {
        $set: {
          image: result.secure_url,
          title,
          subtitle,
          isActive: true,
        },
      },
      { upsert: true }
    );

    res.json({
      success: true,
      message: "Hero updated successfully",
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

/* =============================
   GET ALL HEROES (ADMIN)
============================= */
router.get("/hero", async (req, res) => {
  try {
    const heroes = await HeroBanner.find({})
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

/* =============================
   TOGGLE HERO
============================= */
router.patch("/hero/toggle/:sequence", async (req, res) => {
  try {
    const seq = parseInt(req.params.sequence);

    const hero = await HeroBanner.findOne({ sequence: seq });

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

/* =============================
   DELETE HERO
============================= */
router.delete("/hero/:sequence", async (req, res) => {
  try {
    const seq = parseInt(req.params.sequence);

    const hero = await HeroBanner.findOne({ sequence: seq });

    if (!hero) {
      return res.status(404).json({
        success: false,
        message: "Hero not found",
      });
    }

    if (hero.image) {
      const publicId = hero.image.split("/").pop().split(".")[0];

      await cloudinary.uploader.destroy(
        `hero-banners/${publicId}`
      );
    }

    await HeroBanner.deleteOne({ sequence: seq });

    res.json({
      success: true,
      message: "Hero deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;