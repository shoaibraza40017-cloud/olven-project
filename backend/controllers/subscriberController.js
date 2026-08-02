import Subscriber from "../models/Subscriber.js";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email.",
      });
    }

    // Check duplicate
    const existing = await Subscriber.findOne({
      email: email.toLowerCase(),
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You are already subscribed.",
      });
    }

    // Send email FIRST
    await transporter.sendMail({
      from: `"Dudedice" <${process.env.SMTP_USER}>`, // Must match auth.user
      to: email,
      subject: "🎉 Welcome to Dudedice Club!",
      html: getSubscribeTemplate(email),
    });

    // Save only if email sent successfully
    const subscriber = await Subscriber.create({
      email: email.toLowerCase(),
    });

    return res.status(201).json({
      success: true,
      message: "Subscribed successfully.",
      subscriber,
    });
  } catch (error) {
    console.error("Subscribe Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.response || error.message || "Failed to subscribe.",
    });
  }
};

const getSubscribeTemplate = (email) => {
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">

<style>

body{
margin:0;
padding:0;
background:#f4f4f4;
font-family:Arial,Helvetica,sans-serif;
}

.wrapper{
padding:30px 0;
}

.container{
max-width:650px;
margin:auto;
background:#fff;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 30px rgba(0,0,0,.08);
}

.hero{
background:#000;
padding:45px;
text-align:center;
}

.hero img{
width:180px;
margin-bottom:20px;
}

.hero h1{
color:#fff;
font-size:36px;
margin:0;
font-weight:800;
}

.hero p{
color:#d9d9d9;
font-size:17px;
margin-top:12px;
line-height:1.7;
}

.content{
padding:45px;
}

.content h2{
font-size:28px;
margin:0;
color:#111;
}

.content p{
font-size:16px;
line-height:28px;
color:#555;
margin-top:18px;
}

.box{
background:#fafafa;
border:1px solid #eee;
padding:25px;
margin:30px 0;
border-radius:14px;
}

.box ul{
padding-left:18px;
margin:0;
}

.box li{
margin:12px 0;
font-size:15px;
color:#444;
}

.button{
display:inline-block;
padding:15px 40px;
background:#000;
color:#fff!important;
text-decoration:none;
border-radius:50px;
font-weight:bold;
margin-top:20px;
}

.footer{
background:#111;
padding:35px;
text-align:center;
}

.footer p{
color:#bfbfbf;
font-size:14px;
line-height:24px;
margin:8px 0;
}

.social{
margin-top:15px;
}

.social a{
display:inline-block;
margin:0 8px;
color:#fff;
text-decoration:none;
font-size:14px;
}

</style>

</head>

<body>

<div class="wrapper">

<div class="container">

<div class="hero">

<img src="https://www.dudedice.com/assets/footer_side-BkgU0vEm.png">

<h1>WELCOME TO DUDEDICE</h1>

<p>
You're officially part of the Dudedice community.
Get ready for premium streetwear, exclusive launches,
special discounts and members-only offers.
</p>

</div>

<div class="content">

<h2>Hey ${email.split("@")[0]} 👋</h2>

<p>
Thanks for subscribing to the <strong>Dudedice Newsletter.</strong>
We're excited to have you with us.
</p>

<div class="box">

<ul>

<li>🔥 Early access to new collections</li>

<li>🎁 Exclusive subscriber-only discounts</li>

<li>🚀 Limited edition drops</li>

<li>💥 Fashion inspiration & styling tips</li>

<li>❤️ Special seasonal offers</li>

</ul>

</div>

<center>

<a
href="https://www.dudedice.com"
class="button">
SHOP NOW
</a>

</center>

<p style="margin-top:35px;">
Stay tuned! Amazing collections and exclusive offers are
coming your way.
</p>

</div>

<div class="footer">

<img
src="https://www.dudedice.com/assets/navbar_logo-Bf-0LgTb.png"
width="120">

<p>

Premium Streetwear • Modern Fashion • Everyday Style

</p>

<p>

© 2026 Dudedice. All Rights Reserved.

</p>

<div class="social">

<a href="https://www.instagram.com/">Instagram</a>

<a href="https://www.facebook.com/">Facebook</a>

<a href="https://www.dudedice.com">Website</a>

</div>

</div>

</div>

</div>

</body>

</html>
`;
};