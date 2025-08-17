import Coupon from "../models/couponModel.js";
 
// Create a new coupon (Admin)
const createCoupon = async (req, res) => {
  try {
    const { code, discount, expiry } = req.body;
 
    const existing = await Coupon.findOne({ code: code.toUpperCase() });
    if (existing) {
      return res.status(400).json({ error: "Coupon code already exists" });
    }
 
    const coupon = new Coupon({
      code: code.toUpperCase(),
      discount,
      expiry,
    });
 
    await coupon.save();
    res.status(201).json({ message: "Coupon created successfully", coupon });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
// Validate a coupon (User)
const validateCoupon = async (req, res) => {
  try {
    const { code } = req.params;
 
    const coupon = await Coupon.findOne({ code: code.toUpperCase() });
    if (!coupon) {
      return res.status(404).json({ error: "Invalid coupon code" });
    }
 
    const now = new Date();
    if (now > coupon.expiry) {
      return res.status(400).json({ error: "Coupon has expired" });
    }
 
    res.json({ valid: true, discount: coupon.discount });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
 
// Get all coupons (Admin)
const getAllCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json({ success: true, coupons });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
// Delete a coupon (Admin)
const deleteCoupon = async (req, res) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Coupon deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
export { createCoupon, validateCoupon, getAllCoupons, deleteCoupon };
 
 