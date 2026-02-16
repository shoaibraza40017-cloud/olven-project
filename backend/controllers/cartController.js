import {
  getUserById,
  updateUserCart
} from "../models/userModel.js";

/**
 * ADD PRODUCT TO CART
 */
const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;

    const user = getUserById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    let cartData = user.cartData || {};

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    updateUserCart(userId, cartData);

    res.json({ success: true, message: "Product Added to Cart" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * UPDATE CART
 */
const updateCart = async (req, res) => {
  try {
    const { userId, itemId, size, quantity } = req.body;

    const user = getUserById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    let cartData = user.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = quantity;

    updateUserCart(userId, cartData);

    res.json({ success: true, message: "Cart Updated" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * GET USER CART
 */
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = getUserById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      cartData: user.cartData || {}
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  addToCart,
  updateCart,
  getUserCart
};
