const Razorpay = require("../config/razorpayInstance");
const crypto = require("crypto");
const Order = require("../models/orderModel");
const { paymentConfirmation } = require("../services/notificationService");

// Create Razorpay order
exports.createOrder = async (req, res) => {
  try {
    const { amount, products } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const razorpayOrder = await Razorpay.orders.create(options);

    const order = new Order({
      user: req.user._id,
      products,
      paymentMethod: "Online",
      razorpayOrderId: razorpayOrder.id,
      totalAmount: amount,
    });

    await order.save();

    res.status(200).json({ success: true, razorpayOrder });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Verify payment
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }

    const order = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
    }).populate("user");
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.razorpayPaymentId = razorpay_payment_id;
    order.razorpaySignature = razorpay_signature;
    order.paymentStatus = "Paid";
    await order.save();

    await paymentConfirmation(order.user.email, order); // 📬 EMAIL SENT

    res.status(200).json({ success: true, message: "Payment verified" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Cash on Delivery (COD)
exports.placeCodOrder = async (req, res) => {
  try {
    const { amount, products } = req.body;

    const order = new Order({
      user: req.user._id,
      products,
      paymentMethod: "COD",
      totalAmount: amount,
      paymentStatus: "Pending",
    });

    await order.save();
    await order.populate("user");

    await paymentConfirmation(order.user.email, order); // 📬 EMAIL SENT (for COD too)

    res.status(200).json({
      success: true,
      message: "Order placed successfully (COD)",
      order,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Razorpay webhook handler
exports.handleWebhook = async (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    const body = JSON.stringify(req.body);

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== signature) {
      return res.status(400).json({ message: "Invalid webhook signature" });
    }

    // Optionally log the event or update order/payment status here

    res.status(200).json({ message: "Webhook received" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
