import db from "../config/database.js";

// Create coupon
export const createCoupon = (code, discount, expiry) => {
  return db.prepare(`
    INSERT INTO coupons (code, discount, expiry)
    VALUES (?, ?, ?)
  `).run(code.toUpperCase().trim(), discount, expiry);
};

// Get coupon by code
export const getCouponByCode = (code) => {
  return db.prepare(`
    SELECT * FROM coupons WHERE code = ?
  `).get(code.toUpperCase().trim());
};

// Get all coupons
export const getAllCoupons = () => {
  return db.prepare(`
    SELECT * FROM coupons ORDER BY created_at DESC
  `).all();
};

// Delete coupon
export const deleteCoupon = (id) => {
  return db.prepare(`
    DELETE FROM coupons WHERE id = ?
  `).run(id);
};

// Update coupon
export const updateCoupon = (id, discount, expiry) => {
  return db.prepare(`
    UPDATE coupons
    SET discount = ?, expiry = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(discount, expiry, id);
};
