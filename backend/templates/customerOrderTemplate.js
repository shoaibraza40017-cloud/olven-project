const customerOrderTemplate = ({
  order,
  customerName,
  orderDate,
  invoiceUrl,
  trackUrl,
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

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Dudedice Order Confirmation</title>

</head>

<body style="
margin:0;
padding:0;
background:#f5f5f5;
font-family:Arial,Helvetica,sans-serif;
">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="background:#f5f5f5;padding:40px 10px;">

<tr>

<td align="center">

<table
width="650"
cellpadding="0"
cellspacing="0"
style="
background:#ffffff;
border-radius:16px;
overflow:hidden;
box-shadow:0 10px 30px rgba(0,0,0,.08);
max-width:650px;
width:100%;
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
alt="Dudedice"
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

Premium Menswear Collection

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
margin:auto;
border-radius:50%;
background:#16a34a;
font-size:46px;
color:#fff;
">

✓

</div>

<h1
style="
margin:30px 0 10px;
font-size:34px;
color:#111;
font-weight:700;
">

Order Confirmed

</h1>

<p
style="
margin:0;
font-size:18px;
color:#666;
line-height:32px;
">

Hi <strong>${customerName}</strong>,

<br><br>

Thank you for shopping with
<strong>Dudedice.</strong>

<br>

Your order has been successfully placed and
our team has already started preparing it.

</p>

</td>

</tr>

<!-- ================= ORDER CARD ================= -->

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

<td style="padding:25px;">

<table width="100%">

<tr>

<td width="50%" style="padding-bottom:18px;">

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
letter-spacing:1px;
">

Order Number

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

<td width="50%" align="right">

<div
style="
font-size:12px;
color:#888;
text-transform:uppercase;
letter-spacing:1px;
">

Order Date

</div>

<div
style="
margin-top:8px;
font-size:18px;
font-weight:700;
color:#111;
">

${orderDate}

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
letter-spacing:1px;
">

Payment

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
letter-spacing:1px;
">

Order Status

</div>

<div
style="
display:inline-block;
margin-top:10px;
padding:10px 20px;
background:#dcfce7;
border-radius:30px;
font-weight:bold;
color:#15803d;
font-size:14px;
">

Confirmed

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= INTRO ================= -->

<tr>

<td
style="
padding:0 45px 35px;
">

<h2
style="
margin:0 0 20px;
font-size:24px;
color:#111;
">

What's Next?

</h2>

<p
style="
font-size:16px;
line-height:30px;
color:#555;
margin:0;
">

• Your order has been received successfully.

<br><br>

• Our warehouse team is preparing your products.

<br><br>

• You'll receive another email as soon as your order ships.

<br><br>

• You can track your order anytime using the button below.

</p>

</td>

</tr>

<!-- ================= PRODUCT SECTION START ================= -->

${order.items.map(item=>`
<tr>
<td style="padding:0 40px 35px;">
<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ececec;border-radius:14px;background:#fff;">
<tr>
<td width="150" style="padding:20px;vertical-align:top;">
<img src="${Array.isArray(item.image)?item.image[0]:item.image}" alt="${item.name}" style="width:120px;height:120px;object-fit:cover;border-radius:10px;display:block;">
</td>
<td style="padding:20px;vertical-align:top;">
<div style="font-size:22px;font-weight:700;color:#111;margin-bottom:12px;">${item.name}</div>
<div style="font-size:15px;color:#666;line-height:28px;">Size : <b>${item.size||"-"}</b></div>
<div style="font-size:15px;color:#666;line-height:28px;">Quantity : <b>${item.quantity}</b></div>
<div style="font-size:15px;color:#666;line-height:28px;">Price : <b>₹${item.price}</b></div>
<div style="margin-top:18px;display:inline-block;padding:10px 18px;background:#f4f4f4;border-radius:30px;font-size:14px;font-weight:600;color:#111;">Ready for Processing</div>
</td>
<td align="right" style="padding:20px;vertical-align:top;">
<div style="font-size:13px;color:#888;text-transform:uppercase;">Total</div>
<div style="font-size:28px;font-weight:700;color:#000;margin-top:10px;">₹${item.price*item.quantity}</div>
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
<td style="padding:30px;">
<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:22px;">Shipping Address</div>
<div style="font-size:16px;color:#555;line-height:30px;">
<b>${order.address.firstName} ${order.address.lastName}</b><br>
${order.address.street}<br>
${order.address.city}, ${order.address.state}<br>
${order.address.country} - ${order.address.zipcode}<br>
Phone : ${order.address.phone}<br>
</div>
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:0 40px 40px;">
<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ececec;border-radius:14px;background:#fff;">
<tr>
<td style="padding:30px;">

<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:25px;">
Order Summary
</div>

<table width="100%">

<tr>
<td style="padding:12px 0;font-size:16px;color:#666;">
Subtotal
</td>

<td align="right" style="font-size:16px;font-weight:600;">
₹${subtotal}
</td>
</tr>

<tr>
<td style="padding:12px 0;font-size:16px;color:#666;">
Shipping
</td>

<td align="right" style="font-size:16px;font-weight:600;">

${
  shipping === 0
    ? `<span style="color:#16a34a;font-weight:700;">FREE</span>`
    : `₹${shipping}`
}

</td>
</tr>

<tr>
<td style="padding:12px 0;font-size:16px;color:#666;">
Payment
</td>

<td align="right" style="font-size:16px;font-weight:600;">
${order.paymentMethod}
</td>
</tr>

<tr>
<td colspan="2">
<div style="height:1px;background:#ececec;margin:14px 0;"></div>
</td>
</tr>

<tr>
<td style="padding-top:12px;font-size:22px;font-weight:700;color:#111;">
Grand Total
</td>

<td align="right" style="padding-top:12px;font-size:30px;font-weight:700;color:#000;">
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
<a href="https://dudedice.com/orders" style="display:inline-block;background:#000;color:#fff;text-decoration:none;padding:16px 42px;border-radius:40px;font-size:16px;font-weight:700;">Track Your Order</a>
</td>
</tr>
<tr><td height="18"></td></tr>
<tr>
<td align="center">
<a href="${invoiceUrl}" style="display:inline-block;background:#fff;color:#000;text-decoration:none;padding:16px 42px;border-radius:40px;font-size:16px;font-weight:700;border:2px solid #000;">Download Invoice</a>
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
<div style="font-size:24px;font-weight:700;color:#111;margin-bottom:10px;">Need Help?</div>
<div style="font-size:16px;color:#666;line-height:30px;">If you have any questions about your order, our support team is always here to help.</div>
<div style="margin-top:18px;font-size:17px;font-weight:700;color:#000;">support@dudedice.com</div>
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="background:#000;padding:45px 30px;text-align:center;">
<img src="https://www.dudedice.com/assets/footer_side-BkgU0vEm.png" alt="Dudedice" style="height:60px;margin-bottom:20px;display:block;margin-left:auto;margin-right:auto;">
<div style="font-size:13px;letter-spacing:4px;color:#fff;text-transform:uppercase;">Premium Menswear Collection</div>
<div style="margin:28px 0 18px;">
<a href="https://instagram.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">Instagram</a>
<a href="https://facebook.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">Facebook</a>
<a href="https://x.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">X</a>
</div>
<div style="font-size:15px;color:#bdbdbd;line-height:28px;">Thank you for choosing Dudedice. We appreciate your trust and can't wait to deliver your order.</div>
<div style="margin-top:24px;font-size:13px;color:#888;">© ${new Date().getFullYear()} Dudedice. All Rights Reserved.</div>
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

export default customerOrderTemplate;