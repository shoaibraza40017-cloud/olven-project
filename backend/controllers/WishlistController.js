import {
  getUserById,
  updateUserWishlist
} from "../models/userModel.js";

/**
 * ADD PRODUCT TO WISHLIST
 */
const addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const user = getUserById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const wishlist = user.wishlist || [];

    // prevent duplicates
    if (!wishlist.includes(productId)) {
      wishlist.push(productId);
      updateUserWishlist(userId, wishlist);
    }

    res.json({ success: true, message: "Added to wishlist" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * REMOVE PRODUCT FROM WISHLIST
 */
const updateWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const user = getUserById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const wishlist = (user.wishlist || []).filter(id => id !== productId);

    updateUserWishlist(userId, wishlist);

    res.json({ success: true, message: "Removed from wishlist" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * GET USER WISHLIST
 */
const getUserWishlist = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = getUserById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      wishlist: user.wishlist || []
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  addToWishlist,
  updateWishlist,
  getUserWishlist
};
