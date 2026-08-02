const adminCancelOrderTemplate = ({
  order,
  customerName,
  customerEmail,
  cancelDate,
  cancelledBy,
  refundStatus
}) => {

const cancelledItems = order.items.filter(
item => item.status === "Cancelled"
);

return `

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta
name="viewport"
content="width=device-width,initial-scale=1.0"
>

<title>Order Cancelled | Dudedice Admin</title>

</head>

<body
style="
margin:0;
padding:0;
background:#f5f5f5;
font-family:Arial,Helvetica,sans-serif;
">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#f5f5f5;
padding:40px 10px;
">

<tr>

<td align="center">

<table
width="650"
cellpadding="0"
cellspacing="0"
style="
width:100%;
max-width:650px;
background:#ffffff;
border-radius:16px;
overflow:hidden;
box-shadow:0 10px 30px rgba(0,0,0,.08);
">

<!-- ================= HEADER ================= -->

<tr>

<td
style="
background:#000;
padding:40px 30px;
text-align:center;
">

<img
src="https://www.dudedice.com/assets/footer_side-BkgU0vEm.png"
alt="DudeDice"
style="
height:70px;
display:block;
margin:auto;
"
/>

<div
style="
margin-top:18px;
font-size:13px;
letter-spacing:4px;
color:#ffffff;
text-transform:uppercase;
">

DUDEDICE ADMIN PANEL

</div>

</td>

</tr>

<!-- ================= HERO ================= -->

<tr>

<td
style="
padding:55px 45px;
text-align:center;
">

<div
style="
width:90px;
height:90px;
line-height:90px;
border-radius:50%;
background:#fee2e2;
color:#dc2626;
font-size:42px;
font-weight:bold;
margin:auto;
">

✕

</div>

<h1
style="
margin:28px 0 12px;
font-size:34px;
color:#111;
font-weight:700;
">

Order Cancelled

</h1>

<p
style="
margin:0;
font-size:18px;
line-height:32px;
color:#666;
">

A customer has cancelled one or more items
from an order.

<br><br>

Please review inventory,
payment status and refund process.

</p>

</td>

</tr>

<!-- ================= ORDER DETAILS ================= -->

<tr>

<td style="padding:0 35px 35px;">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#fff5f5;
border:1px solid #fecaca;
border-radius:12px;
">

<tr>

<td style="padding:25px;">

<table width="100%">

<tr>

<td width="50%" style="padding-bottom:18px;">

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
">

Order ID

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:700;
color:#111;
">

#${order._id}

</div>

</td>

<td
width="50%"
align="right"
style="padding-bottom:18px;"
>

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
">

Cancelled On

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:700;
color:#111;
">

${cancelDate}

</div>

</td>

</tr>

<tr>

<td>

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
">

Payment Method

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:700;
color:#111;
">

${order.paymentMethod}

</div>

</td>

<td align="right">

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
">

Refund Status

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:700;
color:#dc2626;
">

${refundStatus}

</div>

</td>

</tr>

<tr>

<td style="padding-top:20px;">

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
">

Cancelled By

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:700;
color:#111;
">

${cancelledBy}

</div>

</td>

<td
align="right"
style="padding-top:20px;"
>

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
">

Cancelled Items

</div>

<div
style="
margin-top:8px;
font-size:22px;
font-weight:700;
color:#111;
">

${cancelledItems.length}

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= CUSTOMER DETAILS ================= -->

<tr>

<td style="padding:0 35px 35px;">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#fafafa;
border:1px solid #ececec;
border-radius:12px;
">

<tr>

<td style="padding:30px;">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:24px;
">

Customer Details

</div>

<table width="100%">

<tr>

<td
style="
padding:12px 0;
border-bottom:1px solid #ececec;
">

<div
style="
font-size:13px;
color:#888;
text-transform:uppercase;
">

Customer Name

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:600;
color:#111;
">

${customerName}

</div>

</td>

</tr>

<tr>

<td
style="
padding:12px 0;
border-bottom:1px solid #ececec;
">

<div
style="
font-size:13px;
color:#888;
text-transform:uppercase;
">

Email

</div>

<div
style="
margin-top:8px;
font-size:17px;
color:#111;
">

${customerEmail}

</div>

</td>

</tr>

<tr>

<td style="padding:12px 0;">

<div
style="
font-size:13px;
color:#888;
text-transform:uppercase;
">

Phone

</div>

<div
style="
margin-top:8px;
font-size:17px;
color:#111;
">

${order.address.phone}

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= CANCELLED PRODUCTS START ================= -->

${cancelledItems.map(item=>`
    <tr>

<td style="padding:0 40px 35px;">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#ffffff;
border:1px solid #ececec;
border-radius:14px;
">

<tr>

<td
width="150"
style="
padding:20px;
vertical-align:top;
">

<img
src="${Array.isArray(item.image) ? item.image[0] : item.image}"
alt="${item.name}"
style="
width:120px;
height:120px;
object-fit:cover;
border-radius:10px;
display:block;
"
/>

</td>

<td
style="
padding:20px;
vertical-align:top;
">

<div
style="
font-size:22px;
font-weight:700;
color:#111;
margin-bottom:12px;
">

${item.name}

</div>

<div
style="
font-size:15px;
color:#666;
line-height:28px;
">

Category :
<b>${item.category || "-"}</b>

</div>

<div
style="
font-size:15px;
color:#666;
line-height:28px;
">

Size :
<b>${item.size || "-"}</b>

</div>

<div
style="
font-size:15px;
color:#666;
line-height:28px;
">

Quantity :
<b>${item.quantity}</b>

</div>

<div
style="
font-size:15px;
color:#666;
line-height:28px;
">

Price :
<b>₹${item.price}</b>

</div>

<div
style="
margin-top:18px;
display:inline-block;
padding:10px 18px;
background:#fee2e2;
color:#b91c1c;
border-radius:30px;
font-size:14px;
font-weight:700;
">

Cancelled

</div>

</td>

<td
align="right"
style="
padding:20px;
vertical-align:top;
">

<div
style="
font-size:13px;
color:#888;
text-transform:uppercase;
">

Item Total

</div>

<div
style="
margin-top:10px;
font-size:30px;
font-weight:700;
color:#000;
">

₹${item.price * item.quantity}

</div>

</td>

</tr>

</table>

</td>

</tr>

`).join("")}

<!-- ================= REFUND SUMMARY ================= -->

<tr>

<td style="padding:0 40px 35px;">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#fafafa;
border:1px solid #ececec;
border-radius:14px;
">

<tr>

<td style="padding:30px;">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:24px;
">

Cancellation Summary

</div>

<table width="100%">

<tr>

<td
style="
padding:12px 0;
font-size:16px;
color:#666;
">

Payment Method

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:#111;
">

${order.paymentMethod}

</td>

</tr>

<tr>

<td
style="
padding:12px 0;
font-size:16px;
color:#666;
">

Payment Status

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:${order.payment ? "#16a34a" : "#dc2626"};
">

${order.payment ? "Paid" : "Pending"}

</td>

</tr>

<tr>

<td
style="
padding:12px 0;
font-size:16px;
color:#666;
">

Refund Status

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:#dc2626;
">

${refundStatus}

</td>

</tr>

<tr>

<td
style="
padding:12px 0;
font-size:16px;
color:#666;
">

Cancelled Items

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
">

${cancelledItems.length}

</td>

</tr>

<tr>

<td colspan="2">

<div
style="
height:1px;
background:#ececec;
margin:18px 0;
">

</div>

</td>

</tr>

<tr>

<td
style="
padding-top:12px;
font-size:22px;
font-weight:700;
color:#111;
">

Cancelled Amount

</td>

<td
align="right"
style="
padding-top:12px;
font-size:30px;
font-weight:700;
color:#111;
">

₹${cancelledItems.reduce(
(total, item) => total + item.price * item.quantity,
0
)}

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= ADMIN ACTION ================= -->

<tr>

<td style="padding:0 40px 45px;">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#fff4e5;
border:1px solid #fed7aa;
border-radius:14px;
">

<tr>

<td
style="
padding:30px;
text-align:center;
">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:15px;
">

Admin Action Required

</div>

<div
style="
font-size:16px;
color:#555;
line-height:30px;
">

Please review this cancellation request.

<br><br>

• Verify payment status.

<br>

• Process refund if applicable.

<br>

• Update inventory stock.

<br>

• Mark the cancelled items in the admin panel.

</div>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= FOOTER ================= -->
<tr>

<td
style="
background:#000;
padding:45px 30px;
text-align:center;
">

<img
src="https://www.dudedice.com/assets/footer_side-BkgU0vEm.png"
alt="DudeDice"
style="
height:60px;
display:block;
margin:0 auto 20px;
"
/>

<div
style="
font-size:13px;
letter-spacing:4px;
color:#ffffff;
text-transform:uppercase;
">

DUDEDICE ADMIN PANEL

</div>

<div
style="
margin:28px 0 18px;
">

<a
href="https://instagram.com/dudedice"
style="
color:#ffffff;
text-decoration:none;
margin:0 12px;
font-size:15px;
font-weight:600;
">

Instagram

</a>

<a
href="https://facebook.com/dudedice"
style="
color:#ffffff;
text-decoration:none;
margin:0 12px;
font-size:15px;
font-weight:600;
">

Facebook

</a>

<a
href="https://x.com/dudedice"
style="
color:#ffffff;
text-decoration:none;
margin:0 12px;
font-size:15px;
font-weight:600;
">

X

</a>

</div>

<div
style="
font-size:15px;
line-height:30px;
color:#d1d5db;
">

This notification was automatically generated by the
<strong>DudeDice Order Management System</strong>.

<br><br>

The cancellation request has been recorded successfully.

Please review the order, update inventory,
process the refund (if applicable),
and ensure the order status reflects the latest changes.

</div>

<div
style="
margin-top:24px;
font-size:15px;
font-weight:700;
color:#ffffff;
">

support@dudedice.com

</div>

<div
style="
margin-top:10px;
font-size:15px;
font-weight:700;
color:#ffffff;
">

admin@dudedice.com

</div>

<div
style="
margin-top:28px;
padding-top:22px;
border-top:1px solid rgba(255,255,255,.12);
font-size:13px;
color:#9ca3af;
">

© ${new Date().getFullYear()} DudeDice.

All Rights Reserved.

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

export default adminCancelOrderTemplate;