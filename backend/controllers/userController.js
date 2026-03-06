import validator from 'validator'
import bcrypt from 'bcryptjs'
import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import crypto from 'crypto'
import nodemailer from 'nodemailer'

const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

// Route for admin login
const adminLogin= async(req,res)=>{
    try {
      
        const {email,password} = req.body

        if (email===process.env.ADMIN_EMAIL && password=== process.env.ADMIN_PASSWORD){
            const token = jwt.sign(email+password,process.env.JWT_SECRET)
            res.json({success:true,token,message:"Logged In Successful Admin"})
        }
        else{
          res.json({success:false,message:"Invalid Credentials"})
        }

    } catch (error) {
      console.log(error);
      res.json({success:false,message:error.message})
    }
}


export const registerUser = async (req, res) => {

  try {

    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmPassword
    } = req.body;

    if (password !== confirmPassword) {
      return res.json({ success: false, message: "Passwords do not match" });
    }

    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email" });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Password must be 8+ chars" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const tempToken = jwt.sign(
      {
        firstName,
        lastName,
        email,
        phone,
        password: hashedPassword,
        otp
      },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    await sendOtpEmail(email, otp);

    res.json({
      success: true,
      message: "OTP sent to email",
      tempToken
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }

};

export const verifyOtp = async (req, res) => {

  const { otp, tempToken } = req.body;

  try {

    const decoded = jwt.verify(tempToken, process.env.JWT_SECRET);

    if (decoded.otp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    const exists = await userModel.findOne({ email: decoded.email });

    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const user = await userModel.create({
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      email: decoded.email,
      phone: decoded.phone,
      password: decoded.password,
      isVerified: true
    });

    const token = createToken(user._id);

    res.json({
      success: true,
      token,
      message: "Registration successful"
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }

};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (!user.isVerified) {
      return res.json({ success: false, message: "Please verify email first" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);

    res.json({
      success: true,
      token,
      message: "Login successful"
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    const resetLink =
      `${process.env.FRONTEND_URL}/reset-password/${token}`;

    const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Reset Password",
      html: `
        <h2>Password Reset</h2>
        <p>Click the link below:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>Valid for 15 minutes</p>
      `
    });

    res.json({ success: true, message: "Reset email sent" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  try {
    const user = await userModel.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.json({ success: false, message: "Invalid or expired token" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.json({ success: true, message: "Password updated successfully" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const sendOtpEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.SMTP_PASS
  }
});

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Verify Your Email",
    html: `
      <h2>Email Verification</h2>
      <p>Your OTP:</p>
      <h1>${otp}</h1>
      <p>Valid for 10 minutes</p>
    `
  });
};

// controllers/userController.js
export const getAllUsers = async (req, res) => {
  try {
    if (!req.isAdmin) {
      return res.json({
        success: false,
        message: "Admin access only"
      });
    }

    const users = await userModel
      .find()
      .select("_id firstName lastName email phone createdAt isVerified");

    res.json({ success: true, users });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await userModel
      .findById(req.userId)
      .select("-password -otp -otpExpires -resetPasswordToken -resetPasswordExpires");

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export {adminLogin};