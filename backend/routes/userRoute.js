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
  googleLogin,
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  changePassword,
  logoutUser,
  deleteAccount,
  updateProfile,
  uploadProfileImage,
  removeProfileImage,
} from "../controllers/userController.js";

import authUser from "../middleware/auth.js";
import upload from "../middleware/multer.js";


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


userRouter.post("/address", authUser, addAddress);

userRouter.get("/address", authUser, getAddresses);

userRouter.put("/address/:id", authUser, updateAddress);

userRouter.delete("/address/:id", authUser, deleteAddress);

userRouter.patch(
  "/address/default/:id",
  authUser,
  setDefaultAddress
);

/* =========================
   USER PROFILE (PROTECTED)
========================= */

// Get Profile
userRouter.get(
  "/profile",
  authUser,
  getUserProfile
);

// Update Profile
userRouter.put(
  "/profile",
  authUser,
  updateProfile
);

// Upload Profile Image
userRouter.put(
  "/profile/image",
  authUser,
  upload.single("image"),
  uploadProfileImage
);

// Remove Profile Image
userRouter.delete(
  "/profile/image",
  authUser,
  removeProfileImage
);

/* =========================
   SECURITY
========================= */

userRouter.put(
  "/change-password",
  authUser,
  changePassword
);

userRouter.post(
  "/logout",
  authUser,
  logoutUser
);

userRouter.delete(
  "/delete-account",
  authUser,
  deleteAccount
);

export default userRouter;