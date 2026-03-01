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
      const { title, subtitle, sequence } = req.body;

      if (![1, 2, 3, 4].includes(Number(sequence))) {
        return res.status(400).json({
          success: false,
          message: "Sequence must be 1, 2, 3 or 4"
        });
      }

      await HeroBanner.updateOne(
        { sequence },
        {
          $set: {
            image: req.file.filename,
            title,
            subtitle,
            isActive: true
          }
        },
        { upsert: true }
      );

      res.json({
        success: true,
        message: `Hero banner ${sequence} updated successfully`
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
    const heroes = await HeroBanner.find({ isActive: true })
      .sort({ sequence: 1 });

    res.json({
      success: true,
      heroes
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default router;