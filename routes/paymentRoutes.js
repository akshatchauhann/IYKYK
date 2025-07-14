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

// Create Razorpay order with token
router.post("/create/:orderId", auth, createOrder);

// Verify Razorpay payment
router.post("/verify", auth, verifyPayment);

// Place COD order
router.post("/cod", auth, placeCodOrder);

// Get Razorpay key
router.get("/key", getRazorpayKey);

//webhook services
router.post(
  "/webhook",
  express.raw({ type: "application/json" }), // ✅ use raw middleware
  handleWebhook
);



module.exports = router;
