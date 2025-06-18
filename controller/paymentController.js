const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/orderModel");

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// Create Razorpay Order
exports.createOrder = async (req, res) => {
  const { amount, currency } = req.body;

  const options = {
    amount: amount * 100, // amount in paise
    currency: currency || "INR",
    receipt: `order_rcptid_${Math.random().toString(36).slice(2)}`,
  };

  try {
    const order = await instance.orders.create(options);
    res.status(200).json({ orderId: order.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Verify Razorpay Payment
exports.verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    orderIdFromDB, // MongoDB order _id
  } = req.body;

  try {
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    const isAuthentic = generatedSignature === razorpay_signature;

    if (!isAuthentic) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Payment signature verification failed",
        });
    }

    // Update order in DB
    await Order.findByIdAndUpdate(orderIdFromDB, {
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      paymentSignature: razorpay_signature,
      paymentStatus: "paid",
    });

    res
      .status(200)
      .json({ success: true, message: "Payment verified successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
