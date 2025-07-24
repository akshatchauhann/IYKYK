const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const User = require("../models/userModel");
const {
  sendEmail,
  paymentConfirmation,
  sendOrderConfirmation,
} = require("../services/notificationService");
const connectedUsers = require("../services/connectedUsers");

// ✅ Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    console.log(
      "createOrder called with items:",
      items,
      "and shippingAddress:",
      shippingAddress
    );

    if (!items || items.length === 0) {
      console.log("No items in order");
      return res.status(400).json({ message: "No items in order" });
    }

    const notifyAdmins = req.app.get("notifyAdmins");
    let total = 0;

    // 🔁 Check stock + calculate total
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        console.log(`Product not found: ${item.product}`);
        return res
          .status(404)
          .json({ message: `Product not found: ${item.product}` });
      }

      // ✅ Check if enough stock
      if (product.stock < item.quantity) {
        console.log(
          `Not enough stock for ${product.name}. Only ${product.stock} left.`
        );
        return res.status(400).json({
          message: `Not enough stock for ${product.name}. Only ${product.stock} left.`,
        });
      }

      total += product.price * item.quantity;

      // ✅ Reduce stock using atomic update to avoid validation errors
      await Product.updateOne(
        { _id: item.product },
        { $inc: { stock: -item.quantity } }
      );

      // ⚠️ Notify admin if stock low
      if (product.stock < 3) {
        console.log(
          `Low stock alert for product: ${product.name}, stock left: ${product.stock}`
        );
        await sendEmail({
          to: process.env.ADMIN_EMAIL,
          subject: "⚠️ Low Stock Alert",
          html: `
            <h3>Artwork Running Low</h3>
            <p><strong>Title:</strong> ${product.name}</p>
            <p><strong>Remaining Stock:</strong> ${product.stock}</p>
          `,
        });

        notifyAdmins({
          type: "stock",
          message: `⚠️ Low stock: ${product.name} has only ${product.stock} left`,
          productId: product._id,
          productName: product.name,
          stock: product.stock,
        });
      }
    }

    // ✅ Create order
    const order = new Order({
      user: req.userId,
      items,
      shippingAddress,
      totalAmount: total,
    });

    await order.save();

    console.log("Order created:", order);

    // ✅ Notify admin of new order
    const user = await User.findById(req.userId);

    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: "🛒 New Order Placed",
      html: `
        <h3>New Order Received</h3>
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>User:</strong> ${user?.name || "N/A"} (${
        user?.email || "N/A"
      })</p>
        <p><strong>Total:</strong> ₹${order.totalAmount}</p>
        <p><strong>Date:</strong> ${new Date(
          order.createdAt
        ).toLocaleString()}</p>
      `,
    });

    console.log("Sending admin notification for new order");

    notifyAdmins({
      type: "order",
      message: `🛒 New order by ${user.name} — ₹${order.totalAmount}`,
      orderId: order._id,
      user: user.name,
      address: order.shippingAddress?.address || "-",
    });

    // ✅ Send confirmation email to user
    await sendOrderConfirmation(user.email, {
      _id: order._id,
      userName: user.name,
      totalAmount: order.totalAmount,
      status: order.status,
    });

    res.status(201).json({ message: "Order created successfully", order });
  } catch (err) {
    console.error("Error creating order:", err);
    res
      .status(500)
      .json({ message: "Error creating order", error: err.message });
  }
};
// ✅ Get logged-in user's orders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .populate("items.product", "name images price"); // only fetch necessary fields

    const formattedOrders = orders.map((order) => ({
      _id: order._id,
      status: order.status,
      isDelivered: order.isDelivered,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod || "N/A",
      shippingAddress: order.shippingAddress || null,
      createdAt: order.createdAt,
      totalAmount: order.totalAmount,
      items: order.items.map((item) => ({
        productId: item.product?._id,
        name: item.product?.name || "Deleted Product",
        image: item.product?.images?.[0] || "", // handle missing image
        artist: item.product?.artist || "Unknown Artist",
        quantity: item.quantity,
        price: item.product?.price || 0,
      })),
    }));

    res.json({ orders: formattedOrders });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching orders",
      error: err.message,
    });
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
    res
      .status(500)
      .json({ message: "Error fetching order", error: err.message });
  }
};

// ✅ Admin: Get all orders
exports.getAllOrders = async (req, res) => {
  // ✅ Already passed protectAdmin, so no need to check again
  try {
    const orders = await Order.find({ status: "confirmed" })
      .sort({ createdAt: -1 })
      .populate("user", "name email phone")
      .populate("items.product", "name price");
    res.json(orders);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching all orders", error: err.message });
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
    const notifyAdmins = req.app.get("notifyAdmins");
    if (paymentStatus === "paid") {
      const user = await User.findById(order.user);
      await sendEmail({
        to: process.env.ADMIN_EMAIL,
        subject: "✅ Payment Completed",
        html: `
          <h3>Payment Completed</h3>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>User:</strong> ${user?.name || "N/A"} (${
          user?.email || "N/A"
        })</p>
          <p><strong>Amount:</strong> ₹${order.totalAmount}</p>
          <p><strong>Paid At:</strong> ${new Date().toLocaleString()}</p>
        `,
      });

      notifyAdmins({
        type: "payment",
        message: `✅ Payment completed for Order ${order._id} (₹${order.totalAmount})`,
      });
    }

    res.json({ message: "Order updated", order });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating order", error: err.message });
  }
};

// ✅ Create empty order token (Razorpay)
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
    res
      .status(201)
      .json({ message: "Order token created", orderId: order._id });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to initialize order", error: err.message });
  }
};

// ✅ Add shipping to order
exports.addShipping = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { fullName, mobile, pin, address, city, state, country } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.shippingAddress = {
      fullName,
      mobile,
      pin,
      address,
      city,
      state,
      country,
    };
    order.status = "shipping-added";
    await order.save();

    res.json({ message: "Shipping details added", order });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to add shipping", error: err.message });
  }
};
