const Order = require("../models/orderModel");
const Product = require("../models/productModel");

exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    // Calculate total
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res
          .status(404)
          .json({ message: `Product ${item.product} not found` });
      }
      total += product.price * item.quantity;
    }

    const order = new Order({
      user: req.userId,
      items,
      shippingAddress,
      total,
    });

    await order.save();

    res.status(201).json({ message: "Order created successfully", order });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error creating order", error: err.message });
  }
};

// ✅ Get all orders for a user (My Orders)
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .populate("items.product");
    res.json(orders);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching orders", error: err.message });
  }
};

// ✅ Get a single order by ID (user or admin)
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product");

    if (!order) return res.status(404).json({ message: "Order not found" });

    // Only allow access if user is owner or admin
    if (order.user._id.toString() !== req.userId && req.userRole !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(order);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching order", error: err.message });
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
    res
      .status(500)
      .json({ message: "Error fetching all orders", error: err.message });
  }
};

// ✅ Update order status (admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    res.json({ message: "Order updated", order });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating order", error: err.message });
  }
};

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

// 🔹 Step 2: Add shipping to order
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