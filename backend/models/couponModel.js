import mongoose from "mongoose";
 
const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  discount: {
    type: Number, // in percent (e.g. 10 means 10%)
    required: true,
  },
  expiry: {
    type: Date,
    required: true,
  },
}, { timestamps: true });
 
export default mongoose.model("Coupon", couponSchema);