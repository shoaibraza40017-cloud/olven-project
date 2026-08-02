const invoiceTemplate=({order,invoiceNumber,invoiceDate,qrCode})=>{

 const subtotal = order.items.reduce(
(total,item)=>total+(item.price*item.quantity),
0
);

const shipping=Math.max(0,order.amount-subtotal);

const grandTotal=order.amount;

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
background:#f3f4f6;
padding:25px;
color:#1f2937;
}

.page{
width:100%;
max-width:820px;
margin:auto;
background:#fff;
padding:28px;
border-radius:12px;
box-shadow:0 10px 30px rgba(0,0,0,.08);
}

.header{
display:flex;
justify-content:space-between;
align-items:flex-start;
padding-bottom:22px;
border-bottom:2px solid #111827;
}

.logo img{
width:180px;
object-fit:contain;
}

.company{
margin-top:14px;
font-size:12px;
line-height:21px;
color:#4b5563;
}

.company b{
font-size:16px;
color:#111827;
}

.invoiceHead{
text-align:right;
}

.invoiceHead h1{
font-size:34px;
letter-spacing:2px;
color:#111827;
margin-bottom:16px;
}

.invoiceTable{
border-collapse:collapse;
}

.invoiceTable td{
padding:6px 0 6px 20px;
font-size:12px;
}

.invoiceTable td:first-child{
font-weight:700;
color:#374151;
}

.invoiceTable td:last-child{
color:#111827;
font-weight:600;
}

.info{
margin-top:24px;
}

.customerCard{
border:1px solid #e5e7eb;
border-radius:10px;
overflow:hidden;
background:#fff;
}

.customerHeader{
background:#111827;
color:#fff;
padding:12px 18px;
font-size:14px;
font-weight:700;
letter-spacing:.5px;
}

.customerBody{
padding:18px;
display:grid;
grid-template-columns:1fr 1fr;
gap:20px;
}

.customerBlock h4{
font-size:13px;
margin-bottom:12px;
color:#111827;
}

.customerBlock p{
font-size:12px;
line-height:22px;
color:#4b5563;
word-break:break-word;
}

.label{
font-weight:700;
color:#111827;
}

.statusPaid{
display:inline-block;
padding:4px 10px;
background:#dcfce7;
color:#166534;
border-radius:20px;
font-size:11px;
font-weight:700;
}

.statusPending{
display:inline-block;
padding:4px 10px;
background:#fee2e2;
color:#991b1b;
border-radius:20px;
font-size:11px;
font-weight:700;
}

.productTable{
width:100%;
border-collapse:collapse;
margin-top:24px;
border:1px solid #e5e7eb;
overflow:hidden;
border-radius:10px;
}

.productTable thead{
background:#111827;
color:#fff;
}

.productTable th{
padding:14px 12px;
font-size:12px;
font-weight:700;
text-transform:uppercase;
letter-spacing:.5px;
}

.productTable td{
padding:16px 12px;
border-bottom:1px solid #e5e7eb;
font-size:12px;
vertical-align:middle;
}

.productTable tbody tr:last-child td{
border-bottom:none;
}

.productTable tbody tr:nth-child(even){
background:#fafafa;
}

.productImage{
width:70px;
height:70px;
border-radius:8px;
object-fit:cover;
border:1px solid #e5e7eb;
}

.productName{
font-size:14px;
font-weight:700;
color:#111827;
margin-bottom:6px;
}

.productCategory{
font-size:11px;
color:#6b7280;
}

.price{
font-weight:700;
color:#111827;
text-align:right;
}

.center{
text-align:center;
}

.right{
text-align:right;
}

.summarySection{
margin-top:28px;
display:flex;
justify-content:space-between;
align-items:flex-start;
gap:24px;
}

.qrCard{
width:220px;
border:1px solid #e5e7eb;
border-radius:10px;
padding:18px;
text-align:center;
background:#fff;
}

.qrCard img{
width:120px;
height:120px;
margin:auto;
display:block;
}

.qrTitle{
margin-top:12px;
font-size:13px;
font-weight:700;
color:#111827;
}

.qrSub{
margin-top:6px;
font-size:11px;
color:#6b7280;
word-break:break-word;
}

.summaryCard{
flex:1;
border:1px solid #e5e7eb;
border-radius:10px;
overflow:hidden;
background:#fff;
}

.summaryHeader{
background:#111827;
color:#fff;
padding:12px 18px;
font-size:14px;
font-weight:700;
}

.summaryTable{
width:100%;
border-collapse:collapse;
}

.summaryTable td{
padding:14px 18px;
font-size:13px;
border-bottom:1px solid #f1f5f9;
}

.summaryTable tr:last-child td{
border-bottom:none;
}

.summaryTable td:last-child{
text-align:right;
font-weight:600;
}

.grandTotal td{
background:#f9fafb;
font-size:18px;
font-weight:700;
border-top:2px solid #111827;
}

.freeShipping{
color:#16a34a;
font-weight:700;
}

.shippingCharge{
color:#111827;
font-weight:700;
}

.discount{
color:#dc2626;
font-weight:700;
}
</style>

</head>

<body>

<div class="page">

<div class="header">

<div>

<div class="logo">
<img src="https://dudedice.com/assets/navbar_logo-Bf-0LgTb.png">
</div>

<div class="company">

<b>DudeDice</b><br>

Premium Streetwear Collection<br>

Ahmedabad, Gujarat<br>

support@dudedice.com<br>

www.dudedice.com

</div>

</div>

<div class="invoiceHead">

<h1>TAX INVOICE</h1>

<table class="invoiceTable">

<tr>

<td>Invoice No</td>

<td>${invoiceNumber}</td>

</tr>

<tr>

<td>Order ID</td>

<td>#${order._id}</td>

</tr>

<tr>

<td>Date</td>

<td>${invoiceDate}</td>

</tr>

<tr>

<td>Payment</td>

<td>${order.paymentMethod}</td>

</tr>

<tr>

<td>Status</td>

<td style="color:${order.payment?"#16a34a":"#dc2626"}">

${order.payment?"PAID":"PENDING"}

</td>

</tr>

<tr>

<td>AWB</td>

<td>

${order.shipyaari?.awb||"-"}

</td>

</tr>

<tr>

<td>Courier</td>

<td>

${order.shipyaari?.courierName||"-"}

</td>

</tr>

</table>

</div>

</div>

<div class="info">

<div class="customerCard">

<div class="customerHeader">

CUSTOMER DETAILS

</div>

<div class="customerBody">

<div class="customerBlock">

<h4>Shipping Address</h4>

<p>

<b>

${order.address.fullName||`${order.address.firstName||""} ${order.address.lastName||""}`.trim()}

</b>

<br><br>

${order.address.addressLine1||order.address.street||""}

${order.address.addressLine2?", "+order.address.addressLine2:""}

${order.address.landmark?", "+order.address.landmark:""}

<br>

${order.address.city||""},

${order.address.state||""}

-

${order.address.pincode||order.address.zipcode||""}

<br>

${order.address.country||"India"}

<br><br>

<span class="label">Phone :</span>

${order.address.mobile||order.address.phone||"-"}

<br>

${order.address.email?`<span class="label">Email :</span> ${order.address.email}`:""}

</p>

</div>

<div class="customerBlock">

<h4>Order Information</h4>

<p>

<span class="label">Invoice :</span>

${invoiceNumber}

<br><br>

<span class="label">Order ID :</span>

#${order._id}

<br><br>

<span class="label">Invoice Date :</span>

${invoiceDate}

<br><br>

<span class="label">Payment :</span>

${order.paymentMethod}

<br><br>

<span class="label">Payment Status :</span>

${
order.payment
?'<span class="statusPaid">PAID</span>'
:'<span class="statusPending">PENDING</span>'
}

<br><br>

<span class="label">AWB :</span>

${order.shipyaari?.awb||"-"}

<br><br>

<span class="label">Courier :</span>

${order.shipyaari?.courierName||"-"}

</p>

</div>

</div>

</div>

</div>

<table class="productTable">

<thead>

<tr>

<th style="width:90px;">Image</th>

<th>Product</th>

<th style="width:90px;">Size</th>

<th style="width:90px;">Qty</th>

<th style="width:120px;">Unit Price</th>

<th style="width:140px;">Amount</th>

</tr>

</thead>

<tbody>

${order.items.map(item=>`

<tr>

<td class="center">

<img
class="productImage"
src="${Array.isArray(item.image)?item.image[0]:item.image}"
>

</td>

<td>

<div class="productName">

${item.name}

</div>

${
item.category
?`
<div class="productCategory">

${item.category}

</div>
`
:""
}

</td>

<td class="center">

${item.size||"-"}

</td>

<td class="center">

${item.quantity}

</td>

<td class="price">

₹${Number(item.price).toFixed(2)}

</td>

<td class="price">

₹${(item.price*item.quantity).toFixed(2)}

</td>

</tr>

`).join("")}

</tbody>

</table>

<div class="summarySection">

<div class="qrCard">

<img src="${qrCode}">

<div class="qrTitle">

Scan to Verify Invoice

</div>

<div class="qrSub">

${invoiceNumber}

</div>

</div>

<div class="summaryCard">

<div class="summaryHeader">

ORDER SUMMARY

</div>

<table class="summaryTable">

<tr>

<td>Subtotal</td>

<td>

₹${subtotal.toFixed(2)}

</td>

</tr>

<tr>

<td>Shipping Charges</td>

<td class="${shipping===0?"freeShipping":"shippingCharge"}">

${shipping===0?"FREE":`₹${shipping.toFixed(2)}`}

</td>

</tr>

<tr>

<td>Discount</td>

<td class="discount">

₹0.00

</td>

</tr>

<tr>

<td>GST</td>

<td>

Included

</td>

</tr>

<tr>

<td>Payment Method</td>

<td>

${order.paymentMethod}

</td>

</tr>

<tr>

<td>Payment Status</td>

<td style="color:${order.payment?"#16a34a":"#dc2626"};">

<b>

${order.payment?"PAID":"PENDING"}

</b>

</td>

</tr>

<tr class="grandTotal">

<td>

Grand Total

</td>

<td>

₹${grandTotal.toFixed(2)}

</td>

</tr>

</table>

</div>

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