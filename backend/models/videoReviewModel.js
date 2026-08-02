import mongoose from "mongoose";

const videoReviewSchema = new mongoose.Schema(
  {
    video: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    outfit: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.VideoReview ||
  mongoose.model("VideoReview", videoReviewSchema);