const express = require("express");
const router = express.Router();
const {
  createOrder,
  verifyPayment,
} = require("../controllers/paymentController");

// Create Razorpay order
router.post("/razorpay", createOrder);

// Verify Razorpay payment after frontend receives success
router.post("/verify", verifyPayment);

module.exports = router;
