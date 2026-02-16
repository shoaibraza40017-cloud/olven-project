import {
  createReview,
  getReviewsByProduct
} from "../models/reviewModel.js";

/**
 * Get all reviews for a specific product
 */
export const getReviews = (req, res) => {
  try {
    const productId = req.params.productId;

    const reviews = getReviewsByProduct(productId);

    res.json(reviews);
  } catch (err) {
    console.error("Get Reviews Error:", err);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

/**
 * Add a new review
 */
export const addReview = (req, res) => {
  try {
    const { productId, name, comment, rating } = req.body;

    console.log("Incoming Review:", req.body); // Debug log

    createReview({
      productId,
      name,
      comment,
      rating: Number(rating)
    });

    res.status(201).json({
      success: true,
      message: "Review added successfully"
    });

  } catch (err) {
    console.error("Review Error:", err);
    res.status(500).json({ error: err.message });
  }
};
