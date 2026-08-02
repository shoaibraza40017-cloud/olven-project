import { sendEmail } from "../utils/mailer.js";
import generateInvoice from "../utils/generateInvoice.js";
import customerOrderTemplate from "../templates/customerOrderTemplate.js";
import adminOrderTemplate from "../templates/adminOrderTemplate.js";

const sendOrderEmails = async ({
   order,
  user,
  adminEmails,
  trackUrl,
  invoiceUrl,
  invoicePath
}) => {

  try {

    const invoiceNumber = `INV-${new Date().getFullYear()}-${order._id
      .toString()
      .slice(-6)
      .toUpperCase()}`;

    const orderDate = new Date(order.createdAt || order.date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );


    const customerHtml = customerOrderTemplate({
      order,
      customerName: `${order.address.firstName} ${order.address.lastName}`,
      orderDate,
      invoiceUrl,
      trackUrl
    });

    const adminHtml = adminOrderTemplate({
      order,
      customerName: `${order.address.firstName} ${order.address.lastName}`,
      customerEmail: order.address.email,
      orderDate,
      invoiceUrl,
      adminOrderUrl: `${process.env.ADMIN_PANEL_URL}/orders/${order._id}`
    });

    // Customer Mail
await sendEmail({
  to: user.email,
  subject: `Your Dudedice Order #${order._id} is Confirmed`,
  html: customerHtml,
  attachments: [
    {
      filename: `Invoice-${invoiceNumber}.pdf`,
      path: invoicePath,
      contentType: "application/pdf"
    }
  ]
});

    console.log("✅ Customer Email Sent");

    // Admin Mail
await sendEmail({
  to: adminEmails,
  subject: `🛒 New Order Received | ${order._id}`,
  html: adminHtml,
  attachments: [
    {
      filename: `Invoice-${invoiceNumber}.pdf`,
      path: invoicePath,
      contentType: "application/pdf"
    }
  ]
});

    console.log("✅ Admin Email Sent");

    return {
      success: true,
      invoiceNumber,
      invoiceUrl,
      invoicePath
    };

  } catch (error) {

    console.log("Order Email Error:", error);

    return {
      success: false
    };

  }

};

export default sendOrderEmails;