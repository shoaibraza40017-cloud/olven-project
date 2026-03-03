// const express = require("express");
// const router = express.Router();
// const nodemailer = require("nodemailer");
// const Contact = require("../models/Contact");

// // POST Contact Form
// router.post("/contact", async (req, res) => {
//   try {
//     const { name, email, phone, message } = req.body;

//     if (!name || !email || !message) {
//       return res.status(400).json({
//         success: false,
//         message: "Please fill all required fields",
//       });
//     }

//     // Save to DB
//     const newContact = await Contact.create({
//       name,
//       email,
//       phone,
//       message,
//     });

//     // Email Setup
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: email,
//       to: process.env.EMAIL_USER,
//       subject: "New Contact Message",
//       html: `
//         <h3>New Message Received</h3>
//         <p><strong>Name:</strong> ${name}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone}</p>
//         <p><strong>Message:</strong> ${message}</p>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Message sent successfully!",
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Server error. Try again later.",
//     });
//   }
// });

// export default contactRoutes;