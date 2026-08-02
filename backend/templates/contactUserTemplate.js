const contactUserTemplate = ({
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

<title>Dudedice Contact Confirmation</title>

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

Message Received

</h1>

<p
style="
margin:0;
font-size:18px;
color:#666;
line-height:32px;
">

Hi <strong>${name}</strong>,

<br><br>

Thank you for contacting
<strong>Dudedice.</strong>

<br><br>

We have successfully received your message.

Our support team is reviewing your request and will respond as soon as possible.

</p>

</td>

</tr>

<!-- ================= MESSAGE ================= -->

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

<td style="padding:28px;">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:25px;
">

Your Message

</div>

<div
style="
background:#fff;
border:1px solid #ececec;
border-radius:10px;
padding:22px;
font-size:16px;
line-height:30px;
color:#555;
white-space:pre-wrap;
">

${message}

</div>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= DETAILS ================= -->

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
margin-bottom:25px;
">

Submission Details

</div>

<table width="100%">

<tr>

<td
style="
padding:14px 0;
font-size:15px;
color:#888;
">

Name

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

Email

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

Phone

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

Submitted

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

<!-- ================= NEXT ================= -->

<tr>

<td
style="
padding:0 40px 35px;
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

What Happens Next?

</div>

<div
style="
font-size:16px;
line-height:30px;
color:#555;
">

• Our support team has received your inquiry.

<br><br>

• We carefully review every message.

<br><br>

• You'll receive a reply within 24 hours.

<br><br>

• Thank you for choosing Dudedice.

</div>

</td>

</tr>

</table>

</td>

</tr>

<!-- ================= BUTTON ================= -->

<tr>

<td
align="center"
style="
padding:0 40px 45px;
">

<a
href="https://dudedice.com"
style="
display:inline-block;
background:#000;
color:#fff;
text-decoration:none;
padding:16px 44px;
border-radius:40px;
font-size:16px;
font-weight:700;
">

Visit Dudedice

</a>

</td>

</tr>

<!-- ================= SUPPORT ================= -->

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
text-align:center;
">

<div
style="
font-size:24px;
font-weight:700;
color:#111;
margin-bottom:12px;
">

Need Help?

</div>

<div
style="
font-size:16px;
line-height:30px;
color:#666;
">

If you have additional questions, feel free to contact us anytime.

</div>

<div
style="
margin-top:18px;
font-size:17px;
font-weight:700;
color:#000;
">

support@dudedice.com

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

Premium Menswear Collection

</div>

<div style="margin:28px 0 18px;">

<a
href="https://www.instagram.com/dudedice_official"
style="
color:#fff;
text-decoration:none;
margin:0 12px;
font-size:15px;
font-weight:600;
">

Instagram

</a>

<a
href="https://www.facebook.com/share/18kyo7SDsr/"
style="
color:#fff;
text-decoration:none;
margin:0 12px;
font-size:15px;
font-weight:600;
">

Facebook

</a>

<a
href="https://x.com/Arifqalbi"
style="
color:#fff;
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
color:#bdbdbd;
line-height:28px;
">

Thank you for contacting Dudedice.
We're committed to providing you with the best support experience.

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

export default contactUserTemplate;