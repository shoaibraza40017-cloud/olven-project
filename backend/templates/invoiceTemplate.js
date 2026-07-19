const invoiceTemplate=({order,invoiceNumber,invoiceDate,qrCode})=>{

  const FREE_DELIVERY_LIMIT = 999;
const DELIVERY_CHARGE = 41;

const subtotal = order.items.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const shipping =
  subtotal >= FREE_DELIVERY_LIMIT
    ? 0
    : DELIVERY_CHARGE;

const grandTotal = subtotal + shipping;

return `

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width,initial-scale=1">

<title>Invoice</title>

<style>

*{margin:0;padding:0;box-sizing:border-box;}

body{font-family:Arial,Helvetica,sans-serif;color:#222;background:#fff;font-size:12px;line-height:1.45;}

.page{width:100%;max-width:794px;margin:auto;}

.header{display:flex;justify-content:space-between;align-items:flex-start;border:1px solid #ddd;padding:16px;border-radius:6px;}

.logo img{height:52px;}

.company{margin-top:8px;font-size:11px;color:#555;line-height:18px;}

.title{text-align:right;}

.title h1{font-size:28px;letter-spacing:1px;}

.title table{margin-top:10px;border-collapse:collapse;font-size:12px;}

.title td{padding:3px 0 3px 12px;}

.info{display:flex;justify-content:space-between;margin-top:15px;gap:15px;}

.box{width:50%;border:1px solid #ddd;border-radius:6px;padding:14px;}

.box h3{font-size:13px;background:#f5f5f5;padding:7px 10px;margin:-14px -14px 10px;border-bottom:1px solid #ddd;}

.box p{font-size:12px;line-height:20px;color:#444;}

.table{width:100%;border-collapse:collapse;margin-top:15px;}

.table th{background:#111;color:#fff;padding:10px 8px;font-size:11px;border:1px solid #ddd;}

.table td{padding:10px 8px;border:1px solid #ddd;font-size:11px;vertical-align:middle;}

.table img{width:48px;height:48px;border-radius:4px;object-fit:cover;}

.right{text-align:right;}

.center{text-align:center;}

.summary{display:flex;justify-content:space-between;align-items:flex-end;margin-top:15px;}

.qr{text-align:center;border:1px solid #ddd;padding:10px;border-radius:6px;width:180px;}

.qr img{width:100px;height:100px;}

.total{width:300px;border-collapse:collapse;}

.total td{padding:8px;border-bottom:1px solid #eee;font-size:12px;}

.total tr:last-child td{font-size:16px;font-weight:bold;border-top:2px solid #222;border-bottom:none;}

.footer{margin-top:18px;border-top:1px solid #ddd;padding-top:8px;text-align:center;font-size:10px;color:#666;}

</style>

</head>

<body>

<div class="page">

<div class="header">

<div>

<div class="logo"><img src="https://www.dudedice.com/assets/navbar_logo-Bf-0LgTb.png"></div>

<div class="company">
<b>Dudedice</b><br>
Premium Menswear Collection<br>
Ahmedabad, Gujarat, India<br>
Email : support@dudedice.com<br>
Website : www.dudedice.com
</div>

</div>

<div class="title">

<h1>TAX INVOICE</h1>

<table>

<tr><td><b>Invoice No</b></td><td>${invoiceNumber}</td></tr>

<tr><td><b>Order ID</b></td><td>#${order._id}</td></tr>

<tr><td><b>Date</b></td><td>${invoiceDate}</td></tr>

<tr><td><b>Payment</b></td><td>${order.paymentMethod}</td></tr>

<tr><td><b>Status</b></td><td style="color:${order.payment?"#16a34a":"#dc2626"};"><b>${order.payment?"PAID":"PENDING"}</b></td></tr>

</table>

</div>

</div>

<div class="info">

  <div class="box" style="width:100%;">

    <h3>Shipping Address</h3>

    <p style="line-height:22px;word-break:break-word;white-space:normal;">

      <b>
${
  order.address.fullName ||
  `${order.address.firstName || ""} ${order.address.lastName || ""}`.trim()
}
</b><br>

${
  order.address.addressLine1 ||
  order.address.street ||
  ""
}
${
  order.address.addressLine2
    ? ", " + order.address.addressLine2
    : ""
}
${
  order.address.landmark
    ? ", " + order.address.landmark
    : ""
}
<br>

${order.address.city || ""}, ${order.address.state || ""}<br>

${order.address.country || "India"} -
${
  order.address.pincode ||
  order.address.zipcode ||
  ""
}
<br>

Phone :
${
  order.address.mobile ||
  order.address.phone ||
  ""
}
<br>

${
  order.address.email
    ? `Email : ${order.address.email}`
    : ""
}

    </p>

  </div>

</div>

<table class="table">

<thead>

<tr>

<th style="width:45%">Product</th>

<th class="center">Image</th>

<th class="center">Size</th>

<th class="center">Qty</th>

<th class="right">Price</th>

<th class="right">Total</th>

</tr>

</thead>

<tbody>

${order.items.map(item=>`

<tr>

<td>

<div style="font-size:13px;font-weight:700;color:#111;">${item.name}</div>

${item.category?`<div style="font-size:10px;color:#777;margin-top:3px;">${item.category}</div>`:""}

</td>

<td class="center">

<img src="${Array.isArray(item.image)?item.image[0]:item.image}">

</td>

<td class="center">

${item.size||"-"}

</td>

<td class="center">

${item.quantity}

</td>

<td class="right">

₹${Number(item.price).toFixed(2)}

</td>

<td class="right">

<b>₹${(item.price*item.quantity).toFixed(2)}</b>

</td>

</tr>

`).join("")}

</tbody>

</table>
<div class="summary">

<div class="qr">

<img src="${qrCode}">

<div style="margin-top:8px;font-size:11px;font-weight:600;">Scan to Verify Invoice</div>

<div style="margin-top:3px;font-size:10px;color:#777;">${invoiceNumber}</div>

</div>

<table class="total">

<tr>
<td>Subtotal</td>
<td class="right">
₹${subtotal.toFixed(2)}
</td>
</tr>

<tr>
<td>Shipping</td>

<td
class="right"
style="font-weight:700;color:${shipping === 0 ? "#16a34a" : "#111"};"
>
${shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`}
</td>

</tr>

<tr>
<td>Discount</td>
<td class="right">
₹0.00
</td>
</tr>

<tr>
<td>Payment</td>
<td class="right">
${order.paymentMethod}
</td>
</tr>

<tr>
<td>Status</td>

<td
class="right"
style="color:${order.payment ? "#16a34a" : "#dc2626"};"
>
<b>${order.payment ? "PAID" : "PENDING"}</b>
</td>

</tr>

<tr>
<td><b>Grand Total</b></td>

<td class="right">
<b>₹${grandTotal.toFixed(2)}</b>
</td>

</tr>

</table>

</div>

<div style="margin-top:16px;border:1px solid #ddd;border-radius:6px;padding:10px;font-size:11px;line-height:18px;">
<b>Declaration :</b> This is a computer generated tax invoice. Goods once sold are subject to the Dudedice Return Policy. Please keep this invoice for warranty and future reference.
</div>

<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:18px;">

<div>
<div style="font-size:11px;color:#666;">Authorized Signatory</div>
<div style="margin-top:32px;font-size:13px;font-weight:700;">Dudedice</div>
</div>

<div style="text-align:right;">
<img src="https://www.dudedice.com/assets/navbar_logo-Bf-0LgTb.png" style="height:42px;">
</div>

</div>

<div class="footer">
This is a computer generated invoice and does not require a physical signature.
</div>

</div>

</body>

</html>

`;

};

export default invoiceTemplate;