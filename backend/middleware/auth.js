// import jwt from "jsonwebtoken";
// import userModel from "../models/userModel.js";

// const authUser = async (req, res, next) => {
//   try {
//     // Expect: Authorization: Bearer <token>
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.json({
//         success: false,
//         message: "Not Authorized. Login again."
//       });
//     }

//     const token = authHeader.split(" ")[1];

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // attach userId safely
//     req.userId = decoded.id;

//     // (optional but recommended)
//     req.user = await userModel
//       .findById(decoded.id)
//       .select("-password");

//     if (!req.user) {
//       return res.json({
//         success: false,
//         message: "User not found"
//       });
//     }

//     next();

//   } catch (error) {
//     return res.json({
//       success: false,
//       message: "Invalid or expired token"
//     });
//   }
// };

// export default authUser;

import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.json({
        success: false,
        message: "Not Authorized. Login again."
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    /**
     * ✅ ADMIN TOKEN
     * admin token payload is STRING
     */
    if (typeof decoded === "string") {
      req.isAdmin = true;
      return next();
    }

    /**
     * ✅ NORMAL USER TOKEN
     */
    if (!decoded.id) {
      return res.json({
        success: false,
        message: "Invalid token"
      });
    }

    req.userId = decoded.id;

    req.user = await userModel
      .findById(decoded.id)
      .select("-password");

    if (!req.user) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    next();

  } catch (error) {
    return res.json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

export default authUser;