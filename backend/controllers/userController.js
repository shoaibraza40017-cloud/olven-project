import validator from 'validator'
import bcrypt from 'bcryptjs'
import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import crypto from 'crypto'
import nodemailer from 'nodemailer'

const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

// Route for user Login
const loginUser =async(req,res)=>{
    try {
      const {email,password}=req.body
      const user = await userModel.findOne({email});
      if(!user){
        return res.json({success:false,message:"User doesn't exists"})
      }

      const isMatch = await bcrypt.compare(password,user.password)
      if(isMatch){
        const token=createToken(user._id)
        res.json({success:true,token,message:"Login Successful"})
      }
      else{
        res.json({success:false,message:"Invalid Credentials"})
      }

    } catch (error) {
      console.log(error);
      res.json({success:false,message:error.message})
    }
}


// Route for user Register
const registerUser =async(req,res)=>{
    try {
      const {name,email,password}=req.body;

      // checking user already exits or not
      const exists=await userModel.findOne({email})
      if(exists){
        return res.json({success:false,message:"User Already Exists"})
      }

      // validating email and strong password
      if(!validator.isEmail(email)){
        return res.json({success:false,message:"Please Enter a Valid email"})
      }
      if(password.length < 8 ){
        return res.json({success:false,message:"Please Enter a strong Passowrd"})
      }

      // Hashing user Password
      const salt =await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(password,salt)

      const newUser= new userModel({
        name,
        email,
        password:hashedPassword
      })

      const user = await newUser.save()

      const token = createToken(user._id)
      res.json({success:true,token,message:"User Created Successfully"})
      
    } catch (error) {
      console.log(error);
      res.json({success:false,message:error.message})
    }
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

const forgotPassword = async (req, res) => {
  const { email } = req.body

  try {
    const user = await userModel.findOne({ email })
    if (!user) {
      return res.json({ success: false, message: "User doesn't exist" })
    }

    const token = crypto.randomBytes(32).toString('hex')
    const expires = Date.now() + 1000 * 60 * 15 // 15 minutes

    user.resetPasswordToken = token
    user.resetPasswordExpires = expires
    await user.save()

     console.log(`Sending reset link to ${email} with token ${token}`)

    // Setup Nodemailer (use your email credentials or service)
    const transporter = nodemailer.createTransport({
      service: 'gmail', // or use Mailtrap in development
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false, // <--- add this line
      },
    })

    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Reset Your Password',
      html: `<p>Click <a href="${resetLink}">here</a> to reset your password. This link is valid for 15 minutes.</p>`,
    })

    res.json({ success: true, message: 'Password reset email sent' })

 } catch (error) {
  console.error("Email sending error:", error)
  res.status(500).json({ success: false, message: 'Something went wrong' })
}

}


const resetPassword = async (req, res) => {
  const { token, password } = req.body

  try {
    const user = await userModel.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    })

    if (!user) {
      return res.json({ success: false, message: 'Invalid or expired token' })
    }

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(password, salt)
    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined

    await user.save()

    res.json({ success: true, message: 'Password updated successfully' })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: 'Something went wrong' })
  }
}

export { loginUser,registerUser,adminLogin,forgotPassword,resetPassword }