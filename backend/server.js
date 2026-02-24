// import express from 'express'
// import cors from 'cors'
// import 'dotenv/config'
// import connectDB from './config/mongodb.js'
// import connectClodinary from './config/cloudinary.js'
// import userRouter from './routes/userRoute.js'
// import productRouter from './routes/productRoute.js'
// import cartRouter from './routes/cartRoute.js'
// import orderRouter from './routes/orderRoute.js'
// import wishlistRouter from './routes/WishlistRoute.js'
// import reviewRouter from './routes/reviewRoutes.js'
// import couponRouter from './routes/couponRoutes.js';
// import collaboratorProductRoutes from "./routes/collaboratorProductRoutes.js";
// import collaboratorCartRoute from "./routes/collaboratorCartRoute.js";
// import adminHeroRoutes from "./routes/adminHeroRoutes.js";
// // App Config
// const app=express()
// const port= process.env.PORT || 4000
// connectDB()
// connectClodinary()

// // middlewares
// app.use(express.json())
// app.use(cors())
// app.use("/uploads", express.static("uploads"));

// app.use("/api/admin", adminHeroRoutes);

// // Api End-Points
// app.use('/api/user',userRouter)
// app.use('/api/product',productRouter)
// app.use('/api/cart',cartRouter)
// app.use('/api/order',orderRouter)
// app.use('/api/wishlist',wishlistRouter)
// app.use("/api/reviews", reviewRouter);
// app.use('/api/coupons', couponRouter);
// app.use("/api/avish-products", collaboratorProductRoutes);
// app.use("/api/avish-cart", collaboratorCartRoute);

// app.get('/',(req,res)=>{
//   res.send("API Working properly")
// })

// app.listen(port,()=>console.log("Server Started on PORT: "+ port))

import express from "express";
import cors from "cors";
import "dotenv/config";

import connectDB from "./config/mongodb.js";
import connectClodinary from "./config/cloudinary.js";

import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import wishlistRouter from "./routes/WishlistRoute.js";
import reviewRouter from "./routes/reviewRoutes.js";
import couponRouter from "./routes/couponRoutes.js";
import collaboratorProductRoutes from "./routes/collaboratorProductRoutes.js";
import collaboratorCartRoute from "./routes/collaboratorCartRoute.js";
import adminHeroRoutes from "./routes/adminHeroRoutes.js";

// App Config
const app = express();

// 🔥 DB & Cloudinary connect (safe for Vercel)
connectDB();
connectClodinary();

// Middlewares
app.use(express.json());
app.use(cors());

// ⚠️ uploads folder (Vercel: read-only, still OK for serving)
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/admin", adminHeroRoutes);
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/coupons", couponRouter);
app.use("/api/avish-products", collaboratorProductRoutes);
app.use("/api/avish-cart", collaboratorCartRoute);

// Test route
app.get("/", (req, res) => {
  res.status(200).send("API Working properly 🚀");
});

/* ❌ REMOVE THIS (VERY IMPORTANT)
app.listen(port, () => console.log("Server Started"));
*/

// ✅ REQUIRED FOR VERCEL
export default app;