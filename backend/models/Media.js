import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    public_id: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["image", "video"],
    },

    title: {
      type: String,
      default: "New Drop", // 🔥 default fallback
    },
    section: {
      type: String,
      enum: ["latest", "vibe", "collections"],
      default: "latest",
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Media", mediaSchema);