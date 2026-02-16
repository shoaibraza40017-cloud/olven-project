import db from "../config/database.js";

/**
 * CREATE REVIEW
 */
export const createReview = ({ productId, name, comment, rating }) => {
  return db.prepare(`
    INSERT INTO reviews (product_id, name, comment, rating)
    VALUES (?, ?, ?, ?)
  `).run(productId, name, comment, rating);
};

/**
 * GET REVIEWS BY PRODUCT
 */
export const getReviewsByProduct = (productId) => {
  return db.prepare(`
    SELECT * FROM reviews
    WHERE product_id = ?
    ORDER BY created_at DESC
  `).all(productId);
};

/**
 * DELETE REVIEW (ADMIN)
 */
export const deleteReview = (id) => {
  return db.prepare(`
    DELETE FROM reviews WHERE id = ?
  `).run(id);
};
