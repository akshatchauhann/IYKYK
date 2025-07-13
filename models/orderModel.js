const mongoose = require("mongoose");

// Embedded Shipping Address Schema
const shippingAddressSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  mobile: { type: String, required: true },
  pin: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, default: "" },
  state: { type: String, required: true },
  country: { type: String, default: "India" },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
    },
  ],
  shippingAddress: {
    type: shippingAddressSchema,
    required: false,
  },
  status: {
    type: String,
    enum: ["initiated", "shipping-added", "payment-pending", "confirmed", "cancelled"],
    default: "initiated",
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ["razorpay", "upi", "cod"], // ✅ only these are allowed
    required: false,
  },
  paymentStatus: {
    type: String,
    enum: ["paid", "pending", "failed"],
    default: "pending",
  },
  razorpayOrderId: {
    type: String,
    default: null,
  },
  razorpayPaymentId: {
    type: String,
    default: null,
  },
  paymentSignature: {
    type: String,
    default: null,
  },
  isDelivered: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
