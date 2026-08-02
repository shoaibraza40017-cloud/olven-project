import { sendEmail } from "../utils/mailer.js";
import customerCancelOrderTemplate from "../templates/customerCancelOrderTemplate.js";
import adminCancelOrderTemplate from "../templates/adminCancelOrderTemplate.js";

const sendCancelOrderEmails = async ({
  order,
  user,
  refundStatus,
  cancelDate,
  cancelledBy = "Customer"
}) => {
  try {

    const customerName = `${user.firstName} ${user.lastName}`;

    const customerHtml = customerCancelOrderTemplate({
      order,
      customerName,
      cancelDate,
      cancelledBy,
      refundStatus,
      supportEmail: process.env.SMTP_USER
    });

    const adminHtml = adminCancelOrderTemplate({
      order,
      customerName,
      customerEmail: user.email,
      cancelDate,
      cancelledBy,
      refundStatus
    });

    // ==========================
    // Customer Email
    // ==========================
    await sendEmail({
      to: user.email,
      subject: `Your Dudedice Order Has Been Cancelled`,
      html: customerHtml
    });

    console.log("✅ Customer Cancel Email Sent");

    // ==========================
    // Admin Email
    // ==========================
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `Order Cancelled | ${order._id}`,
      html: adminHtml
    });

    console.log("✅ Admin Cancel Email Sent");

    return {
      success: true
    };

  } catch (error) {

    console.log("Cancel Order Email Error:", error);

    return {
      success: false
    };

  }
};

export default sendCancelOrderEmails;