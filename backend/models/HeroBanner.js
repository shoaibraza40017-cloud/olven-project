import mongoose from "mongoose";

const heroBannerSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true
  },
  title: String,
  subtitle: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export default mongoose.model("HeroBanner", heroBannerSchema);