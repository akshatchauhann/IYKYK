const express = require("express");
const router = express.Router();
const rateLimit = require("express-rate-limit");
const {
  getAll,
  getMe,
  login,
  logout,
  sendOtp,
  verifyOtpAndRegister,
  verifyEmailChangeOtp,
  updateProfile,
} = require("../controller/userController");

const authMiddleware = require("../middleware/authMiddleware");
const protectAdmin = require("../middleware/adminMiddleware");

// ✅ Login limiter - based on email
const loginLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // 5 attempts per minute
  keyGenerator: (req) => req.body?.email || req.ip,
  message: {
    error: "Too many login attempts for this account. Please wait a minute.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
});

// ✅ OTP limiter - based on phone/email
const otpLimiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutes
  max: 3, // 3 requests per 2 minutes
  keyGenerator: (req) => req.body?.email || req.body?.phone || req.ip,
  message: { error: "Too many OTP requests. Please wait before retrying." },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
});

// ✅ Per-user limiter for authenticated actions
const userLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10, // 10 actions per minute
  keyGenerator: (req) => req.user?.id || req.ip,
  message: { error: "You're doing that too much. Please slow down." },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
});

// 🔐 Auth & account routes
router.post("/register/send-otp", otpLimiter, sendOtp);
router.post("/register/verify", otpLimiter, verifyOtpAndRegister);
router.post("/login", loginLimiter, login);
router.post("/logout", logout); // No rate limiting

// 🔒 Protected routes
router.post(
  "/verify-email-change",
  authMiddleware,
  userLimiter,
  verifyEmailChangeOtp
);
router.get("/me", authMiddleware, userLimiter, getMe);
router.put("/update", authMiddleware, userLimiter, updateProfile);

// 🛡️ Admin route
router.get("/getAll", protectAdmin, getAll); // Optional: Add adminLimiter if needed

module.exports = router;
