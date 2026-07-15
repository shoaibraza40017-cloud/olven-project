const invoiceTemplate = ({
  order,
  invoiceNumber,
  invoiceDate
}) => {

return `

<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width,initial-scale=1">

<title>Invoice</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{
font-family:Arial,Helvetica,sans-serif;
background:#ffffff;
color:#111;
padding:40px;
font-size:14px;
}

.container{
width:100%;
max-width:900px;
margin:auto;
}

.header{
display:flex;
justify-content:space-between;
align-items:flex-start;
padding-bottom:30px;
border-bottom:2px solid #000;
}

.logo img{
height:70px;
}

.brand{
margin-top:12px;
font-size:13px;
letter-spacing:3px;
color:#555;
text-transform:uppercase;
}

.invoice{
text-align:right;
}

.invoice h1{
font-size:38px;
margin-bottom:12px;
}

.invoice p{
font-size:15px;
line-height:28px;
color:#555;
}

.section{
margin-top:35px;
display:flex;
justify-content:space-between;
gap:40px;
}

.card{
width:48%;
border:1px solid #ececec;
border-radius:12px;
padding:25px;
background:#fafafa;
}

.card h3{
font-size:18px;
margin-bottom:18px;
color:#111;
}

.card p{
line-height:30px;
color:#555;
font-size:15px;
}

.summary{
margin-top:35px;
border:1px solid #ececec;
border-radius:12px;
padding:25px;
background:#fafafa;
}

.summary h2{
font-size:22px;
margin-bottom:20px;
}

</style>

</head>

<body>

<div class="container">

<div class="header">

<div class="logo">

<img src="${process.env.LOGO_URL}">

<div class="brand">

Premium Menswear Collection

</div>

</div>

<div class="invoice">

<h1>INVOICE</h1>

<p>

Invoice No : <b>${invoiceNumber}</b><br>

Order ID : <b>#${order._id}</b><br>

Invoice Date : <b>${invoiceDate}</b><br>

Payment : <b>${order.paymentMethod}</b>

</p>

</div>

</div>

<div class="section">

<div class="card">

<h3>Billing Details</h3>

<p>

<b>${order.address.firstName} ${order.address.lastName}</b><br>

${order.address.street}<br>

${order.address.city}, ${order.address.state}<br>

${order.address.country} - ${order.address.zipcode}<br>

Phone : ${order.address.phone}<br>

Email : ${order.address.email}

</p>

</div>

<div class="card">

<h3>Shipping Details</h3>

<p>

<b>${order.address.firstName} ${order.address.lastName}</b><br>

${order.address.street}<br>

${order.address.city}, ${order.address.state}<br>

${order.address.country} - ${order.address.zipcode}<br>

Phone : ${order.address.phone}<br>

Email : ${order.address.email}

</p>

</div>

</div>

<div class="summary">

<h2>Order Details</h2>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:25px;">

<tr style="background:#000;color:#fff;">
<th style="padding:14px;text-align:left;">Product</th>
<th style="padding:14px;text-align:center;">Image</th>
<th style="padding:14px;text-align:center;">Size</th>
<th style="padding:14px;text-align:center;">Qty</th>
<th style="padding:14px;text-align:right;">Price</th>
<th style="padding:14px;text-align:right;">Total</th>
</tr>

${order.items.map(item=>`
<tr style="border-bottom:1px solid #ececec;">

<td style="padding:18px;">
<div style="font-size:16px;font-weight:700;color:#111;">${item.name}</div>
<div style="margin-top:6px;font-size:13px;color:#777;">${item.category||""}</div>
</td>

<td align="center" style="padding:18px;">
<img src="${Array.isArray(item.image)?item.image[0]:item.image}" style="width:75px;height:75px;object-fit:cover;border-radius:8px;border:1px solid #ddd;">
</td>

<td align="center" style="padding:18px;font-size:15px;">
${item.size||"-"}
</td>

<td align="center" style="padding:18px;font-size:15px;">
${item.quantity}
</td>

<td align="right" style="padding:18px;font-size:15px;">
₹${item.price}
</td>

<td align="right" style="padding:18px;font-size:16px;font-weight:700;">
₹${item.price*item.quantity}
</td>

</tr>
`).join("")}

</table>

</div>

<div style="margin-top:40px;display:flex;justify-content:flex-end;">

<table width="360" cellpadding="0" cellspacing="0" style="border:1px solid #ececec;border-radius:12px;background:#fafafa;padding:25px;">

<tr>
<td style="padding:12px 0;font-size:15px;color:#666;">Subtotal</td>
<td align="right" style="font-size:15px;font-weight:600;">
₹${order.amount-41}
</td>
</tr>

<tr>
<td style="padding:12px 0;font-size:15px;color:#666;">Shipping</td>
<td align="right" style="font-size:15px;font-weight:600;">
₹41
</td>
</tr>

<tr>
<td style="padding:12px 0;font-size:15px;color:#666;">Discount</td>
<td align="right" style="font-size:15px;font-weight:600;">
₹0
</td>
</tr>

<tr>
<td style="padding:12px 0;font-size:15px;color:#666;">Payment Method</td>
<td align="right" style="font-size:15px;font-weight:600;">
${order.paymentMethod}
</td>
</tr>

<tr>
<td style="padding:12px 0;font-size:15px;color:#666;">Payment Status</td>
<td align="right" style="font-size:15px;font-weight:700;color:${order.payment?"#16a34a":"#dc2626"};">
${order.payment?"PAID":"PENDING"}
</td>
</tr>

<tr>
<td colspan="2">
<div style="height:1px;background:#dcdcdc;margin:14px 0;"></div>
</td>
</tr>

<tr>
<td style="padding-top:14px;font-size:24px;font-weight:700;color:#111;">
Grand Total
</td>

<td align="right" style="padding-top:14px;font-size:30px;font-weight:700;color:#000;">
₹${order.amount}
</td>
</tr>

</table>

</div>
<div style="margin-top:50px;border:1px solid #ececec;border-radius:12px;background:#fafafa;padding:30px;text-align:center;">
<div style="font-size:28px;font-weight:700;color:#111;margin-bottom:16px;">Thank You ❤️</div>
<div style="font-size:16px;color:#555;line-height:30px;">
Thank you for shopping with <b>Dudedice</b>.<br>
We truly appreciate your trust in our brand.<br>
Your order is being prepared and you'll receive another email once it has been shipped.
</div>
</div>

<div style="margin-top:35px;display:flex;justify-content:space-between;gap:25px;">

<div style="width:48%;border:1px solid #ececec;border-radius:12px;padding:25px;background:#fafafa;">
<div style="font-size:20px;font-weight:700;color:#111;margin-bottom:18px;">Terms & Conditions</div>
<ul style="padding-left:18px;margin:0;color:#555;font-size:14px;line-height:28px;">
<li>Products can be returned only as per our return policy.</li>
<li>Please keep this invoice for future reference.</li>
<li>Prices shown are inclusive of applicable taxes.</li>
<li>Delivery timelines may vary depending on location.</li>
<li>Damaged items must be reported within 48 hours of delivery.</li>
</ul>
</div>

<div style="width:48%;border:1px solid #ececec;border-radius:12px;padding:25px;background:#fafafa;">
<div style="font-size:20px;font-weight:700;color:#111;margin-bottom:18px;">Customer Support</div>
<div style="font-size:15px;color:#555;line-height:30px;">
Email : support@dudedice.com<br>
Phone : +91 XXXXX XXXXX<br>
Website : www.dudedice.com<br>
Working Hours : Mon - Sat<br>
10:00 AM - 7:00 PM
</div>
</div>

</div>

<div style="margin-top:45px;border-top:2px solid #ececec;padding-top:35px;display:flex;justify-content:space-between;align-items:flex-end;">

<div>
<div style="font-size:15px;color:#666;">Authorized By</div>
<div style="margin-top:55px;font-size:18px;font-weight:700;">Dudedice</div>
<div style="font-size:14px;color:#777;">Authorized Signature</div>
</div>

<div style="text-align:right;">
<img src="${process.env.LOGO_URL}" style="height:65px;"><br>
<div style="margin-top:12px;font-size:15px;font-weight:700;">Premium Menswear Collection</div>
</div>

</div>

<div style="margin-top:45px;padding:35px;background:#000;border-radius:12px;text-align:center;">

<img src="${process.env.LOGO_URL}" style="height:60px;display:block;margin:0 auto 20px;">

<div style="font-size:13px;color:#fff;letter-spacing:4px;text-transform:uppercase;">
Premium Menswear Collection
</div>

<div style="margin:28px 0 20px;">

<a href="https://instagram.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">Instagram</a>

<a href="https://facebook.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">Facebook</a>

<a href="https://x.com/dudedice" style="color:#fff;text-decoration:none;margin:0 12px;font-size:15px;font-weight:600;">X</a>

</div>

<div style="font-size:15px;color:#d1d5db;line-height:30px;">
This invoice is generated electronically and does not require a physical signature.
</div>

<div style="margin-top:18px;font-size:15px;color:#d1d5db;">
support@dudedice.com
</div>

<div style="margin-top:24px;font-size:13px;color:#9ca3af;">
© ${new Date().getFullYear()} Dudedice. All Rights Reserved.
</div>

</div>

</div>

</body>

</html>

`;

};

export default invoiceTemplate;