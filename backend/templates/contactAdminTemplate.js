const contactAdminTemplate = ({
  name,
  email,
  phone,
  message,
  submittedAt,
}) => {
  return `

<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>New Contact Request | Dudedice Admin</title>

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
background:#fff;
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

Dudedice Admin Panel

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
background:#000;
font-size:42px;
color:#fff;
">

📩

</div>

<h1
style="
margin:30px 0 10px;
font-size:34px;
font-weight:700;
color:#111;
">

New Contact Form Submission

</h1>

<p
style="
margin:0;
font-size:18px;
line-height:32px;
color:#666;
">

A customer has submitted a new inquiry through the
<strong>Dudedice Contact Form.</strong>

<br><br>

Please review the details below and reply as soon as possible.

</p>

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
border-radius:14px;
">

<tr>

<td style="padding:30px;">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:25px;
">

Customer Information

</div>

<table width="100%">

<tr>

<td
style="
padding:14px 0;
font-size:15px;
color:#888;
">

Customer Name

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:#111;
">

${name}

</td>

</tr>

<tr>

<td
style="
padding:14px 0;
font-size:15px;
color:#888;
">

Email Address

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:#111;
">

${email}

</td>

</tr>

<tr>

<td
style="
padding:14px 0;
font-size:15px;
color:#888;
">

Phone Number

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:#111;
">

${phone}

</td>

</tr>

<tr>

<td
style="
padding:14px 0;
font-size:15px;
color:#888;
">

Submitted On

</td>

<td
align="right"
style="
font-size:16px;
font-weight:700;
color:#111;
">

${submittedAt}

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= CUSTOMER MESSAGE ================= -->

<tr>

<td style="padding:0 35px 35px;">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#fff;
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
margin-bottom:20px;
">

Customer Message

</div>

<div
style="
background:#fafafa;
border:1px solid #ececec;
border-radius:12px;
padding:24px;
font-size:16px;
line-height:30px;
color:#555;
white-space:pre-wrap;
word-break:break-word;
">

${message}

</div>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= QUICK ACTIONS ================= -->

<tr>

<td style="padding:0 35px 40px;">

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
margin-bottom:20px;
">

Quick Actions

</div>

<div
style="
font-size:16px;
color:#555;
line-height:30px;
">

• Review the customer's inquiry carefully.

<br><br>

• Respond within 24 hours for the best customer experience.

<br><br>

• If required, forward the inquiry to the relevant department.

<br><br>

• Keep communication professional and helpful.

</div>

</td>

</tr>

</table>

</td>

</tr>
<!-- ================= ACTION BUTTONS ================= -->

<tr>

<td
align="center"
style="
padding:0 40px 20px;
">

<a
href="mailto:${email}"
style="
display:inline-block;
background:#000;
color:#fff;
text-decoration:none;
padding:16px 42px;
border-radius:40px;
font-size:16px;
font-weight:700;
">

Reply to Customer

</a>

</td>

</tr>

<tr>

<td
align="center"
style="
padding:0 40px 45px;
">

<a
href="https://dudedice.com/admin"
style="
display:inline-block;
background:#fff;
color:#000;
text-decoration:none;
padding:16px 42px;
border-radius:40px;
font-size:16px;
font-weight:700;
border:2px solid #000;
">

Open Admin Dashboard

</a>

</td>

</tr>

<!-- ================= ADMIN NOTES ================= -->

<tr>

<td
style="
padding:0 40px 40px;
">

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

<td
style="
padding:30px;
">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:18px;
">

Admin Reminder

</div>

<div
style="
font-size:16px;
color:#555;
line-height:30px;
">

• Respond to the customer within <strong>24 hours</strong>.

<br><br>

• Verify the customer's query before replying.

<br><br>

• Maintain a professional and friendly tone.

<br><br>

• If additional information is required, contact the customer using the email above.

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
alt="Dudedice"
style="
height:60px;
display:block;
margin:auto;
margin-bottom:20px;
"
/>

<div
style="
font-size:13px;
letter-spacing:4px;
color:#fff;
text-transform:uppercase;
">

Dudedice Admin Notification

</div>

<div
style="
margin:28px 0 18px;
font-size:15px;
color:#bdbdbd;
line-height:28px;
">

This email was automatically generated after a customer submitted the
contact form on the Dudedice website.

</div>

<div
style="
font-size:15px;
color:#ffffff;
font-weight:700;
">

support@dudedice.com

</div>

<div
style="
margin-top:24px;
font-size:13px;
color:#888;
">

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

export default contactAdminTemplate;