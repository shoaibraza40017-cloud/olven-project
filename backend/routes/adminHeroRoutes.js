import express from "express";
import heroUpload from "../middleware/heroUpload.js";
import HeroBanner from "../models/HeroBanner.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.post(
  "/hero",               // ✅ super admin only
  heroUpload.single("image"),
  async (req, res) => {
    try {
      // ❌ Disable old hero
      await HeroBanner.updateMany({}, { isActive: false });

      // ✅ Save new hero
      const hero = new HeroBanner({
        image: req.file.filename,
        title: req.body.title,
        subtitle: req.body.subtitle,
        isActive: true
      });

      await hero.save();

      res.json({
        success: true,
        message: "Hero banner updated successfully"
      });

    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

export default router;