// import express from 'express';
// import {
//   addToCart,
//   updateCart,
//   getUserCart
// } from '../controllers/collaboratorCartControler.js';

// import {
//   listProduct
// } from "../controllers/collaboratorProductController.js";

// import authUser from '../middleware/auth.js';

// const cartRouter = express.Router();

// // ✅ PUBLIC PRODUCT LIST (FIX)
// cartRouter.get('/avish-list', listProduct);

// // 🔒 CART ROUTES (AUTH REQUIRED)
// cartRouter.post('/avish-get', authUser, getUserCart);
// cartRouter.post('/avish-add', authUser, addToCart);
// cartRouter.post('/avish-update', authUser, updateCart);

// export default cartRouter;