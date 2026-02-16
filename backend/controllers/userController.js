import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import nodemailer from "nodemailer";

import {
  createUser,
  getUserByEmail,
  getUserById,
  setResetPassword,
  resetPassword as resetPasswordByToken,
} from "../models/userModel.js";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

/* ===============================
   USER LOGIN
================================ */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = getUserByEmail(email);
    if (!user) {
      return res.json({ success: false, message: "User doesn't exists" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid Credentials" });
    }

    const token = createToken(user.id);
    res.json({ success: true, token, message: "Login Successful" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   USER REGISTER
================================ */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // user exists?
    const exists = getUserByEmail(email);
    if (exists) {
      return res.json({ success: false, message: "User Already Exists" });
    }

    // validate email & password
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please Enter a Valid email" });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please Enter a strong Passowrd",
      });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const result = createUser({
      name,
      email,
      password: hashedPassword,
      role: "user",
    });

    const token = createToken(result.lastInsertRowid);
    res.json({
      success: true,
      token,
      message: "User Created Successfully",
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   ADMIN LOGIN
================================ */
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);
      res.json({
        success: true,
        token,
        message: "Logged In Successful Admin",
      });
    } else {
      res.json({ success: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   FORGOT PASSWORD
================================ */
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = getUserByEmail(email);
    if (!user) {
      return res.json({ success: false, message: "User doesn't exist" });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expires = Date.now() + 1000 * 60 * 15; // 15 minutes

    setResetPassword(email, token, expires);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: { rejectUnauthorized: false },
    });

    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Reset Your Password",
      html: `<p>Click <a href="${resetLink}">here</a> to reset your password. This link is valid for 15 minutes.</p>`,
    });

    res.json({ success: true, message: "Password reset email sent" });

  } catch (error) {
    console.error("Email sending error:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

/* ===============================
   RESET PASSWORD
================================ */
const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  try {
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const result = resetPasswordByToken(token, hashedPassword);

    if (result.changes === 0) {
      return res.json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    res.json({
      success: true,
      message: "Password updated successfully",
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Something went wrong" });
  }
};

export {
  loginUser,
  registerUser,
  adminLogin,
  forgotPassword,
  resetPassword,
};
