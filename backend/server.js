import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import hpp from "hpp";
import path from "path";
import "dotenv/config";

import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import wishlistRouter from "./routes/WishlistRoute.js";
import reviewRouter from "./routes/reviewRoutes.js";
import reviewRouterAdmin from "./routes/reviewsRoutes.js";
import couponRouter from "./routes/couponRoutes.js";
import adminHeroRoutes from "./routes/adminHeroRoutes.js";
import adminHeroArifBanner from "./routes/adminHeroArifBanner.js";
import contactRoutes from "./routes/contactRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import shipyaariRoutes from "./routes/shipyaariRoutes.js";
import subscribe from "./routes/subscribe.js";
import seoRouter from "./routes/seoRoute.js";
import customOrderRouter from "./routes/customOrderRoute.js";

import "./jobs/trackingJob.js";
import "./jobs/pendingBookingJob.js";

const app = express();
const port = process.env.PORT || 4000;

connectDB();
connectCloudinary();

app.set("trust proxy", 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

app.use(
  cors({
    origin: process.env.CLIENT_URL?.split(",") || "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);

app.use(compression());

app.use(
  express.json({
    limit: "50mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb",
  })
);

app.use(mongoSanitize());

app.use(hpp());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

app.use(apiLimiter);

app.use("/api/user/admin", loginLimiter);

app.use("/uploads", express.static("uploads"));
app.use(
  "/invoices",
  express.static(path.join(process.cwd(), "public", "invoices"))
);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API Working 🚀",
  });
});

app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminHeroRoutes);
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/reviews", reviewRouterAdmin);
app.use("/api/coupons", couponRouter);
app.use("/api/arif", adminHeroArifBanner);
app.use("/api/media", mediaRoutes);
app.use("/api/shipyaari", shipyaariRoutes);
app.use("/api/custom-orders", customOrderRouter);
app.use("/api", subscribe);
app.use("/", seoRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message,
  });
});

app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});

export default app;