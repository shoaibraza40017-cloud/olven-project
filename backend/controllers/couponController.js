import db from "../config/database.js";

/**
 * Create a new coupon (Admin)
 */
const createCoupon = (req, res) => {
  try {
    const { code, discount, expiry } = req.body;
    const couponCode = code.toUpperCase().trim();

    // Check if coupon exists
    const existing = db
      .prepare("SELECT id FROM coupons WHERE code = ?")
      .get(couponCode);

    if (existing) {
      return res.status(400).json({ error: "Coupon code already exists" });
    }

    // Insert coupon
    db.prepare(`
      INSERT INTO coupons (code, discount, expiry)
      VALUES (?, ?, ?)
    `).run(couponCode, discount, expiry);

    res.status(201).json({
      message: "Coupon created successfully",
      coupon: { code: couponCode, discount, expiry },
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Validate a coupon (User)
 */
const validateCoupon = (req, res) => {
  try {
    const couponCode = req.params.code.toUpperCase().trim();

    const coupon = db.prepare(`
      SELECT * FROM coupons WHERE code = ?
    `).get(couponCode);

    if (!coupon) {
      return res.status(404).json({ error: "Invalid coupon code" });
    }

    if (new Date() > new Date(coupon.expiry)) {
      return res.status(400).json({ error: "Coupon has expired" });
    }

    res.json({
      valid: true,
      discount: coupon.discount,
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * Get all coupons (Admin)
 */
const getAllCoupons = (req, res) => {
  try {
    const coupons = db.prepare(`
      SELECT * FROM coupons
      ORDER BY created_at DESC
    `).all();

    res.json({ success: true, coupons });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Delete a coupon (Admin)
 */
const deleteCoupon = (req, res) => {
  try {
    db.prepare(`
      DELETE FROM coupons WHERE id = ?
    `).run(req.params.id);

    res.json({
      success: true,
      message: "Coupon deleted successfully",
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export {
  createCoupon,
  validateCoupon,
  getAllCoupons,
  deleteCoupon
};
