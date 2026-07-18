import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      default: ""
    },

    lastName: {
      type: String,
      default: ""
    },

    email: {
      type: String,
      unique: true,
      required: true
    },

    phone: {
      type: String,
      default: ""
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"]
    },

    // Password Google users ke liye optional rahega
    password: {
      type: String,
      default: null
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    otp: String,
    otpExpires: Date,

    resetPasswordToken: String,
    resetPasswordExpires: Date,

    // Google Login
    googleId: {
      type: String,
      default: null
    },

    profileImage: {
      type: String,
      default: ""
    },

    loginProvider: {
      type: String,
      enum: ["email", "google"],
      default: "email"
    },

    cartData: {
      type: Object,
      default: {}
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("User", userSchema);