import express from "express";
import {
  registerUser,
  verifyOtp,
  loginUser,
  forgotPassword,
  resetPassword,
  getAllUsers,
  adminLogin,
  getUserProfile,
  googleLogin
} from "../controllers/userController.js";

import authUser from "../middleware/auth.js";

const userRouter = express.Router();

/* =========================
   AUTH & REGISTRATION
========================= */

userRouter.post("/admin", adminLogin);

// Register → Send Email OTP
userRouter.post("/register", registerUser);

// Verify Email OTP
userRouter.post("/verify-otp", verifyOtp);

// Login (only verified users)
userRouter.post("/login", loginUser);
userRouter.post("/google-login", googleLogin);

/* =========================
   PASSWORD RESET
========================= */

userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password", resetPassword);

/* =========================
   USER PROFILE (PROTECTED)
========================= */

userRouter.get("/profile", authUser, getUserProfile);
userRouter.get("/all", authUser, getAllUsers);

export default userRouter;