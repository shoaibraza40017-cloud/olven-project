const adminOrderTemplate = ({
  order,
  customerName,
  customerEmail,
  orderDate,
  adminOrderUrl,
  invoiceUrl
}) => {

  const FREE_DELIVERY_LIMIT = 999;
const DELIVERY_CHARGE = 41;

const subtotal = order.items.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const shipping =
  subtotal >= FREE_DELIVERY_LIMIT ? 0 : DELIVERY_CHARGE;

const grandTotal = subtotal + shipping;

return `

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>New Order | Dudedice</title>
</head>

<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:40px 10px;">
<tr>
<td align="center">

<table width="650" cellpadding="0" cellspacing="0" style="width:100%;max-width:650px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.08);">

<tr>
<td style="background:#000;padding:40px 30px;text-align:center;">
<img src="${process.env.LOGO_URL}" style="height:70px;display:block;margin:auto;">
<div style="margin-top:18px;font-size:13px;letter-spacing:4px;color:#fff;text-transform:uppercase;">DUDEDICE ADMIN PANEL</div>
</td>
</tr>

<tr>
<td style="padding:55px 45px;text-align:center;">
<div style="width:90px;height:90px;line-height:90px;border-radius:50%;background:#000;color:#fff;font-size:42px;font-weight:bold;margin:auto;">🛒</div>
<h1 style="margin:28px 0 10px;font-size:34px;color:#111;">New Order Received</h1>
<p style="margin:0;font-size:18px;color:#666;line-height:32px;">
A new order has been placed on <b>Dudedice</b>.<br>
Please review and start processing this order.
</p>
</td>
</tr>

<tr>
<td style="padding:0 35px 35px;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #ececec;border-radius:12px;">
<tr>
<td style="padding:25px;">

<table width="100%">

<tr>
<td width="50%" style="padding-bottom:18px;">
<div style="font-size:12px;color:#888;text-transform:uppercase;">Order ID</div>
<div style="margin-top:8px;font-size:18px;font-weight:700;color:#111;">#${order._id}</div>
</td>

<td width="50%" align="right">
<div style="font-size:12px;color:#888;text-transform:uppercase;">Order Date</div>
<div style="margin-top:8px;font-size:18px;font-weight:700;color:#111;">${orderDate}</div>
</td>
</tr>

<tr>
<td>
<div style="font-size:12px;color:#888;text-transform:uppercase;">Payment</div>
<div style="margin-top:8px;font-size:18px;font-weight:700;color:#111;">${order.paymentMethod}</div>
</td>

<td align="right">
<div style="font-size:12px;color:#888;text-transform:uppercase;">Order Amount</div>
<div style="margin-top:8px;font-size:22px;font-weight:700;color:#000;">₹${order.amount}</div>
</td>
</tr>

</table>

</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:0 35px 35px;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #ececec;border-radius:12px;">
<tr>
<td style="padding:30px;">

<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:24px;">Customer Details</div>

<table width="100%">

<tr>
<td style="padding:12px 0;border-bottom:1px solid #eee;">
<div style="font-size:13px;color:#888;text-transform:uppercase;">Customer Name</div>
<div style="margin-top:8px;font-size:18px;font-weight:600;color:#111;">${customerName}</div>
</td>
</tr>

<tr>
<td style="padding:12px 0;border-bottom:1px solid #eee;">
<div style="font-size:13px;color:#888;text-transform:uppercase;">Email</div>
<div style="margin-top:8px;font-size:17px;color:#111;">${customerEmail}</div>
</td>
</tr>

<tr>
<td style="padding:12px 0;">
<div style="font-size:13px;color:#888;text-transform:uppercase;">Phone</div>
<div style="margin-top:8px;font-size:17px;color:#111;">${order.address.phone}</div>
</td>
</tr>

</table>

</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:0 45px 35px;">
<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:18px;">Order Processing</div>
<p style="margin:0;font-size:16px;color:#666;line-height:30px;">
A new customer order is waiting for confirmation. Verify payment details, prepare the products and dispatch the shipment as soon as possible.
</p>
</td>
</tr>
${order.items.map(item=>`
<tr>
<td style="padding:0 40px 35px;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fff;border:1px solid #ececec;border-radius:14px;">
<tr>

<td width="150" style="padding:20px;vertical-align:top;">
<img src="${Array.isArray(item.image)?item.image[0]:item.image}" style="width:120px;height:120px;object-fit:cover;border-radius:10px;display:block;">
</td>

<td style="padding:20px;vertical-align:top;">
<div style="font-size:22px;font-weight:700;color:#111;margin-bottom:12px;">${item.name}</div>
<div style="font-size:15px;color:#666;line-height:28px;">Category : <b>${item.category||"-"}</b></div>
<div style="font-size:15px;color:#666;line-height:28px;">Size : <b>${item.size||"-"}</b></div>
<div style="font-size:15px;color:#666;line-height:28px;">Quantity : <b>${item.quantity}</b></div>
<div style="font-size:15px;color:#666;line-height:28px;">Price : <b>₹${item.price}</b></div>
<div style="margin-top:18px;display:inline-block;padding:10px 18px;background:#fff4d6;color:#946200;border-radius:30px;font-size:14px;font-weight:700;">Pending Processing</div>
</td>

<td align="right" style="padding:20px;vertical-align:top;">
<div style="font-size:13px;color:#888;text-transform:uppercase;">Item Total</div>
<div style="margin-top:10px;font-size:30px;font-weight:700;color:#000;">₹${item.price*item.quantity}</div>
</td>

</tr>
</table>
</td>
</tr>
`).join("")}

<tr>
<td style="padding:0 40px 35px;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #ececec;border-radius:14px;">
<tr>

<td width="50%" style="padding:30px;vertical-align:top;">
<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:22px;">Shipping Address</div>
<div style="font-size:16px;color:#555;line-height:30px;">
<b>${order.address.firstName} ${order.address.lastName}</b><br>
${order.address.street}<br>
${order.address.city}, ${order.address.state}<br>
${order.address.country} - ${order.address.zipcode}<br>
Phone : ${order.address.phone}<br>
</div>
</td>

<td width="50%" style="padding:30px;vertical-align:top;border-left:1px solid #ececec;">
<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:22px;">Payment Details</div>
<div style="font-size:16px;color:#555;line-height:32px;">
Payment Method : <b>${order.paymentMethod}</b><br>
Payment Status : <b>${order.payment?"Paid":"Pending"}</b><br>
Order Status : <b>Order Placed</b><br>
Items : <b>${order.items.length}</b>
</div>
</td>

</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:0 40px 40px;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fff;border:1px solid #ececec;border-radius:14px;">
<tr>
<td style="padding:30px;">

<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:25px;">Order Summary</div>

<table width="100%">

<tr>
  <td style="padding:12px 0;font-size:16px;color:#666;">
    Subtotal
  </td>

  <td
    align="right"
    style="font-size:16px;font-weight:600;"
  >
    ₹${subtotal}
  </td>
</tr>

<tr>
  <td style="padding:12px 0;font-size:16px;color:#666;">
    Shipping Charge
  </td>

  <td
    align="right"
    style="font-size:16px;font-weight:600;color:${shipping === 0 ? "#16a34a" : "#111"};"
  >
    ${shipping === 0 ? "FREE" : `₹${shipping}`}
  </td>
</tr>

<tr>
  <td style="padding:12px 0;font-size:16px;color:#666;">
    Payment Method
  </td>

  <td
    align="right"
    style="font-size:16px;font-weight:600;"
  >
    ${order.paymentMethod}
  </td>
</tr>

<tr>
  <td style="padding:12px 0;font-size:16px;color:#666;">
    Payment Status
  </td>

  <td
    align="right"
    style="font-size:16px;font-weight:600;color:${order.payment ? "#16a34a" : "#dc2626"};"
  >
    ${order.payment ? "Paid" : "Pending"}
  </td>
</tr>

<tr>
  <td colspan="2">
    <div
      style="height:1px;background:#ececec;margin:16px 0;"
    ></div>
  </td>
</tr>

<tr>
  <td
    style="padding-top:12px;font-size:22px;font-weight:700;color:#111;"
  >
    Grand Total
  </td>

  <td
    align="right"
    style="padding-top:12px;font-size:32px;font-weight:700;color:#000;"
  >
    ₹${grandTotal}
  </td>
</tr>

</table>

</td>
</tr>
</table>
</td>
</tr>
<tr>
<td style="padding:0 40px 45px;">
<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center">
<a href="${adminOrderUrl}" style="display:inline-block;background:#000;color:#fff;text-decoration:none;padding:16px 42px;border-radius:40px;font-size:16px;font-weight:700;">View Order</a>
</td>
</tr>

<tr><td height="18"></td></tr>

<tr>
<td align="center">
<a href="${invoiceUrl}" style="display:inline-block;background:#fff;color:#000;text-decoration:none;padding:16px 42px;border-radius:40px;font-size:16px;font-weight:700;border:2px solid #000;">Download Invoice</a>
</td>
</tr>

<tr><td height="18"></td></tr>

<tr>
<td align="center">
<a href="${process.env.ADMIN_PANEL_URL}" style="display:inline-block;background:#111827;color:#fff;text-decoration:none;padding:16px 42px;border-radius:40px;font-size:16px;font-weight:700;">Open Admin Dashboard</a>
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:0 40px 45px;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #ececec;border-radius:14px;">
<tr>
<td style="padding:28px;text-align:center;">
<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:12px;">Admin Notification</div>
<div style="font-size:16px;color:#666;line-height:30px;">
A new order has been placed on <b>Dudedice</b>. Please verify the order, confirm payment status, prepare the shipment and update tracking details as soon as possible.
</div>
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="background:#000;padding:45px 30px;text-align:center;">

<img src="${process.env.LOGO_URL}" alt="Dudedice" style="height:60px;display:block;margin:0 auto 20px;">

<div style="font-size:13px;letter-spacing:4px;color:#fff;text-transform:uppercase;">DUDEDICE ADMIN</div>

<div style="margin:28px 0 18px;">

<a href="https://instagram.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">Instagram</a>

<a href="https://facebook.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">Facebook</a>

<a href="https://x.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">X</a>

</div>

<div style="font-size:15px;color:#cfcfcf;line-height:30px;">
This email was generated automatically by the Dudedice ordering system.<br>
Please do not reply directly to this email.
</div>

<div style="margin-top:22px;font-size:14px;color:#9ca3af;">
Support : support@dudedice.com
</div>

<div style="margin-top:12px;font-size:14px;color:#9ca3af;">
Admin : admin@dudedice.com
</div>

<div style="margin-top:24px;font-size:13px;color:#6b7280;">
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

`;
};

export default adminOrderTemplate;