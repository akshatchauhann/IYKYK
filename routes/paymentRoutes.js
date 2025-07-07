const express = require("express");
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  placeCodOrder,
 
} = require("../controller/paymentController");
const auth = require("../middleware/authMiddleware");

// Create Razorpay order with token
router.post("/create/:orderId", auth, createOrder);

// Verify Razorpay payment
router.post("/verify", auth, verifyPayment);

// Place COD order
router.post("/cod", auth, placeCodOrder);


module.exports = router;
