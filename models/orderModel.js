const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, required: true },
    },
  ],
  shippingAddress: {
    type: Object, // Can be replaced with embedded address schema
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending",
  },
  total: { type: Number, required: true },

  paymentMethod: {
    type: String,
    enum: ["razorpay", "upi", "cod"],
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ["paid", "pending", "failed"],
    default: "pending",
  },
  razorpayOrderId: { type: String, default: null }, // From Razorpay (optional)
  razorpayPaymentId: { type: String, default: null }, // From Razorpay (optional)
  paymentSignature: { type: String, default: null }, // For verification
  totalAmount: { type: Number, required: true },
  isDelivered: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order", orderSchema);
