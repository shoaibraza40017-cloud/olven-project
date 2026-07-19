import validator from 'validator'
import bcrypt from 'bcryptjs'
import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { OAuth2Client } from "google-auth-library";
import { v2 as cloudinary } from "cloudinary";
import { verifyMaharashtraPincode } from "../utils/pincodeValidator.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const createToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );
};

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


let tempUsers = {}; // temporary store (production me Redis use karo)

// export const registerUser = async (req, res) => {
//   try {
//     const { firstName, lastName, email, phone, password, confirmPassword } = req.body;

//     if (password !== confirmPassword) {
//       return res.json({ success: false, message: "Passwords do not match" });
//     }

//     const exists = await userModel.findOne({ email });
//     if (exists) {
//       return res.json({ success: false, message: "User already exists" });
//     }

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     // 🔥 TEMP STORE (DB nahi)
//     tempUsers[email] = {
//       firstName,
//       lastName,
//       email,
//       phone,
//       password: await bcrypt.hash(password, 10),
//       otp,
//       otpExpires: Date.now() + 10 * 60 * 1000
//     };

//     await sendOtpEmail(email, otp);

//     res.json({
//       success: true,
//       message: "OTP sent"
//     });

//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };


export const registerUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      gender,
      password,
      confirmPassword
    } = req.body;

    if (password !== confirmPassword) {
      return res.json({
        success: false,
        message: "Passwords do not match"
      });
    }

    if (!gender) {
      return res.json({
        success: false,
        message: "Please select gender"
      });
    }

    const exists = await userModel.findOne({ email });

    if (exists) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // 🔥 TEMP STORE (DB nahi)
    tempUsers[email] = {
      firstName,
      lastName,
      email,
      phone,
      gender,
      password: await bcrypt.hash(password, 10),
      otp,
      otpExpires: Date.now() + 10 * 60 * 1000
    };

    await sendOtpEmail(email, otp);

    res.json({
      success: true,
      message: "OTP sent"
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};


export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const tempUser = tempUsers[email];

  if (!tempUser) {
    return res.json({
      success: false,
      message: "No registration found"
    });
  }

  if (tempUser.otp !== otp) {
    return res.json({
      success: false,
      message: "Invalid OTP"
    });
  }

  if (tempUser.otpExpires < Date.now()) {
    return res.json({
      success: false,
      message: "OTP expired"
    });
  }

  const user = await userModel.create({
    ...tempUser,
    isVerified: true
  });

  delete tempUsers[email];

  const token = createToken(user._id);

  res.json({
    success: true,
    token
  });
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
    user.lastLogin = new Date();
    await user.save();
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
  host: "smtp.zoho.in",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.SMTP_PASS
  }
});

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Welcome to Dudedice • Verify Your Email",
    html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dudedice Verification</title>
</head>

<body style="margin:0;padding:40px 15px;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center">

<table width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#ffffff;border-radius:18px;padding:45px;">

<tr>
<td align="center">

<img
src="https://www.dudedice.com/assets/footer_side-BkgU0vEm.png"
alt="Dudedice"
width="170"
style="display:block;border:0;outline:none;text-decoration:none;">

</td>
</tr>

<tr>
<td align="center" style="padding-top:35px;">

<h2 style="margin:0;font-size:24px;color:#111;">
Welcome to Dudedice • Verify Your Email
</h2>

</td>
</tr>

<tr>
<td style="padding-top:25px;font-size:17px;color:#555;line-height:30px;">

Hi <b>${email.split("@")[0]}</b>,

<br><br>

Welcome to <b>Dudedice</b>.

<br><br>

Use the verification code below to complete your registration.

</td>
</tr>

<tr>
<td align="center" style="padding:40px 0;">

<div style="
display:inline-block;
background:#111;
color:#fff;
padding:18px 35px;
border-radius:14px;
font-size:34px;
font-weight:700;
letter-spacing:14px;
font-family:Arial,sans-serif;
">

${otp}

</div>

</td>
</tr>

<tr>
<td align="center" style="font-size:15px;color:#666;">

This verification code expires in
<b>10 minutes</b>.

</td>
</tr>

<tr>
<td style="padding-top:35px;font-size:15px;color:#777;line-height:28px;">

If you didn't request this verification code, you can safely ignore this email.

</td>
</tr>

<tr>
<td style="padding-top:40px;border-top:1px solid #eeeeee;">

<div style="font-size:15px;font-weight:600;color:#111;">
Need help?
</div>

<div style="margin-top:10px;font-size:15px;color:#666;">
support@dudedice.com
</div>

<div style="margin-top:35px;font-size:13px;color:#999;text-align:center;">
© ${new Date().getFullYear()} Dudedice. All Rights Reserved.
</div>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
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
      .select(
        "-password -otp -otpExpires -resetPasswordToken -resetPasswordExpires"
      );

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        isVerified: user.isVerified,
        googleId: user.googleId,
        profileImage: user.profileImage,
        loginProvider: user.loginProvider,
        cartData: user.cartData,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        addresses: user.addresses,
      }
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, gender } = req.body;

    if (!firstName?.trim()) {
      return res.json({
        success: false,
        message: "First name is required",
      });
    }

    if (!lastName?.trim()) {
      return res.json({
        success: false,
        message: "Last name is required",
      });
    }

    if (!phone?.trim()) {
      return res.json({
        success: false,
        message: "Phone number is required",
      });
    }

    if (!["Male", "Female", "Other"].includes(gender)) {
      return res.json({
        success: false,
        message: "Invalid gender",
      });
    }

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    user.firstName = firstName.trim();
    user.lastName = lastName.trim();
    user.phone = phone.trim();
    user.gender = gender;

    await user.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        profileImage: user.profileImage,
        loginProvider: user.loginProvider,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};


export const uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    const user = await userModel.findById(req.userId).select("profileImage");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Upload new image first
    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: "dudedice/profile",
      resource_type: "image",
    });

    const oldImage = user.profileImage;

    // Update DB
    await userModel.findByIdAndUpdate(req.userId, {
      profileImage: uploadResult.secure_url,
    });

    // Delete old image in background (don't wait)
    if (oldImage) {
      setImmediate(async () => {
        try {
          const publicId = oldImage
            .split("/")
            .slice(-2)
            .join("/")
            .replace(/\.[^/.]+$/, "");

          await cloudinary.uploader.destroy(publicId);
        } catch (err) {
          console.log("Old image delete failed:", err.message);
        }
      });
    }

    return res.json({
      success: true,
      message: "Profile image updated successfully",
      profileImage: uploadResult.secure_url,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const uploadProfileImage = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.json({
//         success: false,
//         message: "Please select an image",
//       });
//     }

//     const user = await userModel.findById(req.userId);

//     if (!user) {
//       return res.json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     // Delete old image (optional)
//     if (user.profileImage) {
//       try {
//         const parts = user.profileImage.split("/");
//         const fileName = parts[parts.length - 1].split(".")[0];

//         await cloudinary.uploader.destroy(
//           `dudedice/profile/${fileName}`
//         );
//       } catch (err) {}
//     }

//     const result = await cloudinary.uploader.upload(req.file.path, {
//       folder: "dudedice/profile",
//     });

//     user.profileImage = result.secure_url;

//     await user.save();

//     res.json({
//       success: true,
//       message: "Profile image updated successfully",
//       profileImage: result.secure_url,
//     });
//   } catch (error) {
//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const removeProfileImage = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.profileImage) {
      return res.json({
        success: false,
        message: "No profile image found",
      });
    }

    try {
      const publicId = user.profileImage
        .split("/")
        .pop()
        .split(".")[0];

      await cloudinary.uploader.destroy(
        `dudedice/profile/${publicId}`
      );
    } catch {}

    user.profileImage = "";

    await user.save();

    res.json({
      success: true,
      message: "Profile image removed successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// export const addAddress = async (req, res) => {
//   try {
//     const {
//       fullName,
//       mobile,
//       alternateMobile,
//       addressLine1,
//       addressLine2,
//       landmark,
//       city,
//       state,
//       pincode,
//       country,
//       addressType,
//       isDefault,
//     } = req.body;

//     if (
//       !fullName ||
//       !mobile ||
//       !addressLine1 ||
//       !city ||
//       !state ||
//       !pincode
//     ) {
//       return res.json({
//         success: false,
//         message: "Please fill all required fields",
//       });
//     }

//     const user = await userModel.findById(req.userId);

//     if (!user) {
//       return res.json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     if (isDefault) {
//       user.addresses.forEach((address) => {
//         address.isDefault = false;
//       });
//     }

//     user.addresses.push({
//       fullName,
//       mobile,
//       alternateMobile,
//       addressLine1,
//       addressLine2,
//       landmark,
//       city,
//       state,
//       pincode,
//       country: country || "India",
//       addressType: addressType || "Home",
//       isDefault:
//         isDefault || user.addresses.length === 0,
//     });

//     await user.save();

//     res.json({
//       success: true,
//       message: "Address added successfully",
//       addresses: user.addresses,
//     });
//   } catch (error) {
//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


export const addAddress = async (req, res) => {
  try {
    const {
      fullName,
      mobile,
      alternateMobile,
      addressLine1,
      addressLine2,
      landmark,
      pincode,
      country,
      addressType,
      isDefault,
    } = req.body;

    if (
      !fullName ||
      !mobile ||
      !addressLine1 ||
      !pincode
    ) {
      return res.json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Verify Pincode
    const verification =
      await verifyMaharashtraPincode(pincode);

    if (!verification.success) {
      return res.json({
        success: false,
        message: verification.message,
      });
    }

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    if (isDefault) {
      user.addresses.forEach((address) => {
        address.isDefault = false;
      });
    }

    user.addresses.push({
      fullName,
      mobile,
      alternateMobile,
      addressLine1,
      addressLine2,
      landmark,
      city: verification.city,
      state: verification.state,
      pincode,
      country: country || "India",
      addressType: addressType || "Home",
      isDefault:
        isDefault || user.addresses.length === 0,
      deliveryAvailable: true,
    });

    await user.save();

    return res.json({
      success: true,
      message: "Address added successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    const address = user.addresses.id(id);

    if (!address) {
      return res.json({
        success: false,
        message: "Address not found",
      });
    }

    // Verify pincode if changed
    if (req.body.pincode) {
      const verification =
        await verifyMaharashtraPincode(
          req.body.pincode
        );

      if (!verification.success) {
        return res.json({
          success: false,
          message: verification.message,
        });
      }

      req.body.city = verification.city;
      req.body.state = verification.state;
      req.body.deliveryAvailable = true;
    }

    Object.assign(address, req.body);

    if (req.body.isDefault) {
      user.addresses.forEach((item) => {
        item.isDefault =
          item._id.toString() === id;
      });
    }

    await user.save();

    return res.json({
      success: true,
      message: "Address updated successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// export const updateAddress = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const user = await userModel.findById(req.userId);

//     if (!user) {
//       return res.json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     const address = user.addresses.id(id);

//     if (!address) {
//       return res.json({
//         success: false,
//         message: "Address not found",
//       });
//     }

//     Object.assign(address, req.body);

//     if (req.body.isDefault) {
//       user.addresses.forEach((item) => {
//         item.isDefault = item._id.toString() === id;
//       });
//     }

//     await user.save();

//     res.json({
//       success: true,
//       message: "Address updated successfully",
//       addresses: user.addresses,
//     });
//   } catch (error) {
//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    const address = user.addresses.id(id);

    if (!address) {
      return res.json({
        success: false,
        message: "Address not found",
      });
    }

    const wasDefault = address.isDefault;

    address.deleteOne();

    if (wasDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    await user.save();

    res.json({
      success: true,
      message: "Address deleted successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const getAddresses = async (req, res) => {
  try {
    const user = await userModel
      .findById(req.userId)
      .select("addresses");

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      addresses: user.addresses || [],
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

export const setDefaultAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    let found = false;

    user.addresses.forEach((address) => {
      if (address._id.toString() === id) {
        address.isDefault = true;
        found = true;
      } else {
        address.isDefault = false;
      }
    });

    if (!found) {
      return res.json({
        success: false,
        message: "Address not found",
      });
    }

    await user.save();

    res.json({
      success: true,
      message: "Default address updated",
      addresses: user.addresses,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};


export const changePassword = async (req, res) => {
  try {
    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.json({
        success: false,
        message: "Passwords do not match",
      });
    }

    if (newPassword.length < 6) {
      return res.json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    if (user.loginProvider === "google") {
      return res.json({
        success: false,
        message:
          "Google account users cannot change password.",
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    user.password = hashedPassword;

    await user.save();

    res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const logoutUser = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;

    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    if (user.loginProvider === "email") {
      if (!password) {
        return res.json({
          success: false,
          message: "Password is required",
        });
      }

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.json({
          success: false,
          message: "Invalid password",
        });
      }
    }

    await userModel.findByIdAndDelete(req.userId);

    res.json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.json({
        success: false,
        message: "Google credential is required"
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    const {
      sub,
      email,
      given_name,
      family_name,
      picture,
      email_verified
    } = payload;

    if (!email_verified) {
      return res.json({
        success: false,
        message: "Google email is not verified"
      });
    }

    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({
        firstName: given_name,
        lastName: family_name,
        email,
        googleId: sub,
        profileImage: picture,
        isVerified: true,
        loginProvider: "google"
      });
    } else {
      if (!user.googleId) {
        user.googleId = sub;
      }

      user.profileImage = picture;
      user.loginProvider = "google";
      user.isVerified = true;

      await user.save();
    }

    user.lastLogin = new Date();
    await user.save();
    const token = createToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        profileImage: user.profileImage
      },
      message: "Google Login Successful"
    });

  } catch (error) {
    console.log(error);

    res.json({
      success: false,
      message: error.message
    });
  }
};

export {adminLogin};