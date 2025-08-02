// const jwt = require("jsonwebtoken")
// const User = require("../models/User")

// // Middleware to verify JWT token
// const authenticateToken = async (req, res, next) => {
//   try {
//     const authHeader = req.headers["authorization"]
//     const token = authHeader && authHeader.split(" ")[1] // Bearer TOKEN

//     if (!token) {
//       return res.status(401).json({
//         error: "Access token required",
//         code: "NO_TOKEN",
//       })
//     }

//     // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET)

//     // Get user from database
//     const user = await User.findById(decoded.userId)
//     if (!user) {
//       return res.status(401).json({
//         error: "Invalid token - user not found",
//         code: "INVALID_TOKEN",
//       })
//     }

//     // Add user to request object
//     req.user = user
//     next()
//   } catch (error) {
//     console.error("Auth Middleware Error:", error)

//     if (error.name === "JsonWebTokenError") {
//       return res.status(401).json({
//         error: "Invalid token",
//         code: "INVALID_TOKEN",
//       })
//     }

//     if (error.name === "TokenExpiredError") {
//       return res.status(401).json({
//         error: "Token expired",
//         code: "TOKEN_EXPIRED",
//       })
//     }

//     return res.status(500).json({
//       error: "Authentication error",
//       code: "AUTH_ERROR",
//     })
//   }
// }

// // Optional: Middleware to check if user is admin
// const requireAdmin = (req, res, next) => {
//   if (!req.user || req.user.role !== "admin") {
//     return res.status(403).json({
//       error: "Admin access required",
//       code: "INSUFFICIENT_PERMISSIONS",
//     })
//   }
//   next()
// }

// module.exports = {
//   authenticateToken,
//   requireAdmin,
// }



import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        error: "Access token required",
        code: "NO_TOKEN",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token decoded:', decoded); // Debug

    // Get user from database
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({
        error: "Invalid token - user not found",
        code: "INVALID_TOKEN",
      });
    }

    console.log('User authenticated:', user.name); // Debug

    // Add user to request object
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        error: "Invalid token",
        code: "INVALID_TOKEN",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Token expired",
        code: "TOKEN_EXPIRED",
      });
    }

    return res.status(500).json({
      error: "Authentication error",
      code: "AUTH_ERROR",
    });
  }
};

export { authenticateToken };