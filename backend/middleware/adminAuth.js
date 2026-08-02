import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  try {
    console.log("Headers:", req.headers);

    const token = req.headers.token;

    console.log("Received Token:", token);

    if (!token) {
      return res.json({
        success: false,
        message: "Token Missing"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    console.log(
      process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD
    );

    if (decoded !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.json({
        success: false,
        message: "Invalid Token"
      });
    }

    next();
  } catch (err) {
    console.log(err);

    return res.json({
      success: false,
      message: err.message,
    });
  }
};

export default adminAuth;