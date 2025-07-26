const express = require("express");
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  placeCodOrder,
  handleWebhook,
  getRazorpayKey,
} = require("../controller/paymentController");
const auth = require("../middleware/authMiddleware");

const rateLimit = require("express-rate-limit");

// Per-user rate limiter
const userRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  keyGenerator: (req) => req.user?.id || req.ip, // fallback to IP if unauthenticated
  message: { error: "Too many requests, please slow down." },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
});

// Create Razorpay order with token
router.post("/create/:orderId", auth, userRateLimiter, createOrder);

// Verify Razorpay payment
router.post("/verify", auth, userRateLimiter, verifyPayment);

// Place COD order
router.post("/cod", auth, userRateLimiter, placeCodOrder);

// Get Razorpay key
router.get("/key", getRazorpayKey);

//webhook services
router.post(
  "/webhook",
  express.raw({ type: "application/json" }), // ✅ use raw middleware
  handleWebhook
);

module.exports = router;
