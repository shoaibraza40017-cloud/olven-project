import Contact from "../models/ContactModel.js";

import { sendEmail } from "../utils/mailer.js";

import contactUserTemplate from "../templates/contactUserTemplate.js";
import contactAdminTemplate from "../templates/contactAdminTemplate.js";

export const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newContact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    const submittedAt = new Date().toLocaleString("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
    });

    // Send confirmation email to customer

    await sendEmail({
      to: email,
      subject: "We've Received Your Message | Dudedice",
      html: contactUserTemplate({
        name,
        email,
        phone,
        message,
        submittedAt,
      }),
    });

    // Send notification email to admin

    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `📩 New Contact Form Submission - ${name}`,
      html: contactAdminTemplate({
        name,
        email,
        phone,
        message,
        submittedAt,
      }),
    });

    return res.status(201).json({
      success: true,
      message: "Thank you! Your message has been sent successfully.",
    });

  } catch (error) {

    console.error("Contact Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });

  }
};