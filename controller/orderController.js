const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const User = require("../models/userModel");
const { sendEmail } = require("../services/notificationService");

// ✅ Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    // ✅ Calculate total and check stock
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.product} not found` });
      }

      total += product.price * item.quantity;

      // 🔁 Reduce stock
      product.stock -= item.quantity;
      await product.save();

      // ✅ Notify admin if stock < 3
      if (product.stock < 3) {
        await sendEmail({
          to: process.env.ADMIN_EMAIL,
          subject: "⚠️ Low Stock Alert",
          html: `
            <h3>Artwork Running Low</h3>
            <p><strong>Title:</strong> ${product.title}</p>
            <p><strong>Remaining Stock:</strong> ${product.stock}</p>
          `,
        });
      }
    }

    const order = new Order({
      user: req.userId,
      items,
      shippingAddress,
      totalAmount: total,
    });

    await order.save();

    // ✅ Notify admin of new order
    const user = await User.findById(req.userId);
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: "🛒 New Order Placed",
      html: `
        <h3>New Order Received</h3>
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>User:</strong> ${user?.name || "N/A"} (${user?.email || "N/A"})</p>
        <p><strong>Total:</strong> ₹${order.totalAmount}</p>
        <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
      `,
    });

    res.status(201).json({ message: "Order created successfully", order });
  } catch (err) {
    res.status(500).json({ message: "Error creating order", error: err.message });
  }
};

// ✅ Get logged-in user's orders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .populate("items.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders", error: err.message });
  }
};

// ✅ Get order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product");

    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.user._id.toString() !== req.userId && req.userRole !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Error fetching order", error: err.message });
  }
};

// ✅ Admin: Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    if (req.userRole !== "admin")
      return res.status(403).json({ message: "Forbidden" });

    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("user", "name email");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching all orders", error: err.message });
  }
};

// ✅ Admin: Update order status & payment
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    // ✅ Notify admin on successful payment
    if (paymentStatus === "paid") {
      const user = await User.findById(order.user);
      await sendEmail({
        to: process.env.ADMIN_EMAIL,
        subject: "✅ Payment Completed",
        html: `
          <h3>Payment Completed</h3>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>User:</strong> ${user?.name || "N/A"} (${user?.email || "N/A"})</p>
          <p><strong>Amount:</strong> ₹${order.totalAmount}</p>
          <p><strong>Paid At:</strong> ${new Date().toLocaleString()}</p>
        `,
      });
    }

    res.json({ message: "Order updated", order });
  } catch (err) {
    res.status(500).json({ message: "Error updating order", error: err.message });
  }
};

// ✅ Create empty order token (e.g. Razorpay flow)
exports.initOrder = async (req, res) => {
  try {
    const order = new Order({
      user: req.user._id,
      items: [],
      totalAmount: 0,
      status: "initiated",
      paymentStatus: "pending",
    });
    await order.save();
    res.status(201).json({ message: "Order token created", orderId: order._id });
  } catch (err) {
    res.status(500).json({ message: "Failed to initialize order", error: err.message });
  }
};

// ✅ Add shipping to order
exports.addShipping = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { fullName, mobile, pin, address, city, state, country } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.shippingAddress = { fullName, mobile, pin, address, city, state, country };
    order.status = "shipping-added";
    await order.save();

    res.json({ message: "Shipping details added", order });
  } catch (err) {
    res.status(500).json({ message: "Failed to add shipping", error: err.message });
  }
};
