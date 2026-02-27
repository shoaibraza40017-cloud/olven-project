import express from "express";
import heroUpload from "../middleware/heroUpload.js";
import HeroBanner from "../models/HeroBanner.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.post(
  "/hero",
  heroUpload.single("image"),
  async (req, res) => {
    try {
      const { title, subtitle } = req.body;

      await HeroBanner.findOneAndUpdate(
        {}, // match first document
        {
          image: req.file.filename,
          title,
          subtitle,
          isActive: true
        },
        {
          upsert: true, // 🔥 create if not exists
          new: true
        }
      );

      res.json({
        success: true,
        message: "Hero banner replaced successfully"
      });

    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message
      });
    }
  }
);

router.get("/hero", async (req, res) => {
  try {
    const hero = await HeroBanner.findOne().sort({ updatedAt: -1 });

    if (!hero) {
      return res.json({
        success: true,
        hero: null
      });
    }

    res.json({
      success: true,
      hero
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;