""// controllers/paymentController.js
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/orderModel");
const {paymentConfirmation} = require("../services/notificationService");

// 🔐 Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// Get Razorpay key for frontend
exports.getRazorpayKey = (req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID || "" });
};

// 🔹 Step 1: Create Razorpay order for a given backend orderId
exports.createOrder = async (req, res) => {
  try {
    const { amount, items } = req.body;
    const { orderId } = req.params;

    console.log("Payment createOrder called with amount:", amount, "items:", items, "orderId:", orderId);

    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    const order = await Order.findById(orderId);
    if (!order) {
      console.log("Order not found for orderId:", orderId);
      return res.status(404).json({ message: "Order not found" });
    }

    order.razorpayOrderId = razorpayOrder.id;
    order.totalAmount = amount;
    order.items = items;
    order.paymentMethod = "razorpay";
    order.status = "payment-pending";
    await order.save();

    res.status(200).json({ success: true, razorpayOrder });
  } catch (err) {
    console.error("Error in payment createOrder:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// 🔹 Step 2: Verify Razorpay payment
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;
    if (!isValid) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.paymentStatus = "paid";
    order.status = "confirmed";
    order.razorpayPaymentId = razorpay_payment_id;
    order.paymentSignature = razorpay_signature;
    await order.save();

    await paymentConfirmation(order.user.email, order);

    res.json({ message: "Payment verified and order confirmed", order });
  } catch (err) {
    res.status(500).json({ message: "Verification failed", error: err.message });
  }
};

// 🔹 Step 3: Place COD order with token
exports.placeCodOrder = async (req, res) => {
  try {
    const { orderId, amount, items } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.totalAmount = amount;
    order.items = items;
    order.paymentMethod = "cod";
    order.status = "confirmed";
    order.paymentStatus = "pending";
    await order.save();

    await paymentConfirmation(order.user.email, order);

    res.json({ message: "COD order placed successfully", order });
  } catch (err) {
    res.status(500).json({ message: "COD order failed", error: err.message });
  }
};

// 🔹 Step 4: Webhook for server-to-server Razorpay (optional)

exports.handleWebhook = async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers["x-razorpay-signature"];
    const rawBody = req.body;

    // Verify signature (only if using express.raw)
    const digest = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (digest !== signature) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    const event = JSON.parse(rawBody.toString());

    if (event.event === "payment.captured") {
      const payment = event.payload.payment.entity;

      // ✅ Update order in DB
      const updatedOrder = await Order.findOneAndUpdate(
        { razorpayOrderId: payment.order_id }, // match Razorpay order ID
        {
          razorpayPaymentId: payment.id,
          paymentStatus: "paid",
          status: "confirmed",
        },
        { new: true }
      );

      if (updatedOrder) {
        console.log("✅ Order updated after payment:", updatedOrder._id);
        return res.status(200).json({ received: true });
      } else {
        console.warn("⚠️ Order not found for Razorpay Order ID:", payment.order_id);
        return res.status(404).json({ message: "Order not found" });
      }
    }

    // Optional: handle other events like payment.failed etc.
    res.status(200).json({ received: true });

  } catch (err) {
    console.error("❌ Webhook error:", err.message);
    res.status(500).json({
      message: "Webhook error",
      error: err.message,
    });
  }
};