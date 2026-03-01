import userModel from "../models/userModel.js";
import CollaboratorCart from "../models/CollaboratorCartModel.js";
import productModel from "../models/collaboratorProductModel.js"
// ADD TO CART
const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { itemId, size } = req.body;

    const product = await productModel.findById(itemId);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    const parentProductId = product.parentId || product._id;

    let cart = await CollaboratorCart.findOne({ userId });
    if (!cart) cart = new CollaboratorCart({ userId, cartData: {} });

    if (!cart.cartData[parentProductId]) {
      cart.cartData[parentProductId] = {};
    }

    cart.cartData[parentProductId][size] =
      (cart.cartData[parentProductId][size] || 0) + 1;

    cart.markModified("cartData");
    await cart.save();

    res.json({ success: true, cartData: cart.cartData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Add to cart failed" });
  }
};

const updateCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { itemId, size, quantity } = req.body; // itemId MUST be parentId

    const cart = await CollaboratorCart.findOne({ userId });

    if (!cart || !cart.cartData[itemId]) {
      return res.json({ success: false, message: "Item not found" });
    }

    if (quantity <= 0) {
      delete cart.cartData[itemId][size];
      if (Object.keys(cart.cartData[itemId]).length === 0) {
        delete cart.cartData[itemId];
      }
    } else {
      cart.cartData[itemId][size] = quantity;
    }

    cart.markModified("cartData");
    await cart.save();

    res.json({ success: true, cartData: cart.cartData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Update cart failed" });
  }
};

const getUserCart = async (req, res) => {
  const userId = req.user._id;

  const cart = await CollaboratorCart.findOne({ userId });

  res.json({
    success: true,
    cartData: cart?.cartData || {}
  });
};

export { addToCart, updateCart, getUserCart };