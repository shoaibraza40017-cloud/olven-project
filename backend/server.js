import express from "express";
import cors from "cors";
import "dotenv/config";
import path from "path";

const app = express(); // ✅ FIRST create app
const port = process.env.PORT || 4000;

import connectDB from "./config/mongodb.js";
import connectClodinary from "./config/cloudinary.js";

import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import wishlistRouter from "./routes/WishlistRoute.js";
import reviewRouter from "./routes/reviewRoutes.js";
import reviewRouterAdmin from "./routes/reviewsRoutes.js";
import couponRouter from "./routes/couponRoutes.js";
import adminHeroRoutes from "./routes/adminHeroRoutes.js";
import heroRoutes from "./routes/adminHeroRoutes.js";
import AdminHeroArifBanner from "./routes/adminHeroArifBanner.js";

// ✅ IMPORT CONTACT ROUTE
import contactRoutes from "./routes/contactRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import "./config/redis.js";

// 🔥 DB & Cloudinary connect
connectDB();
connectClodinary();

// Middlewares
app.use(express.json());
app.use(cors("*"));

// 🔥🔥🔥 FIX (THIS WAS MISSING)
app.use("/uploads", express.static("uploads"));
app.use(
  "/invoices",
  express.static(path.join(process.cwd(), "public", "invoices"))
);

// ✅ ADD CONTACT ROUTE HERE (after app init)
app.use("/api/contact", contactRoutes);

// Routes
app.use("/api/admin", adminHeroRoutes);
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/coupons", couponRouter);
app.use("/api/admin", heroRoutes);
app.use("/api/arif", AdminHeroArifBanner);
app.use("/api/reviews", reviewRouterAdmin);
app.use("/api/media", mediaRoutes);

// Test route
app.get("/", (req, res) => {
  res.status(200).send("API Working properly 🚀");
});

// Start server
app.listen(port, () => console.log("Server Started on PORT: " + port));

export default app;