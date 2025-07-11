const User = require("../../models/userModel");
const Order = require("../../models/orderModel");
const Address = require("../../models/addressModel");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const otpStore = require("../../utils/otpStore");

// Allowed admin roles
const allowedRoles = ["admin"];

/**
 * Register Admin - with OTP and role
 */
exports.registerAdmin = async (req, res) => {
  try {
    let { email, otp, name, password, role } = req.body;

    // Normalize role to lowercase
    if (role) {
      role = role.toLowerCase();
    }

    console.log("Register Admin - role:", role);
    console.log("Register Admin - password (plain):", password);

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid admin role" });
    }

    const stored = otpStore.get(email);
    if (!stored || stored.otp !== otp) {
      return res.status(403).json({ message: "Invalid or expired OTP" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Admin already registered" });
    }

    // Create new admin user
    const newAdmin = new User({
      name,
      email,
      password,
      role,
    });

    await newAdmin.save();
    otpStore.remove(email);

    const token = jwt.sign(
      { id: newAdmin._id, email: newAdmin.email, role: newAdmin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false, // Set to true in production
      sameSite: "Lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    return res.status(201).json({
      message: "Admin registered successfully",
      user: {
        id: newAdmin._id,
        name: newAdmin.name,
        email: newAdmin.email,
        role: newAdmin.role,
      },
    });
  } catch (err) {
    console.error("Admin registration error:", err);
    res.status(500).json({ message: "Server error during registration" });
  }
};

/**
 * Login Admin
 */
exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login attempt with email:", email);

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(404).json({ message: "Account not found" });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: not an admin" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("Missing JWT_SECRET in .env");
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: "Admin login successful",
      token,  // include token in response body
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({
      message: "Server error during admin login",
      error: err.message,
    });
  }
};

exports.getUserProfileByAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("📥 Admin requested profile for userId:", id);

    if (!req.admin || req.admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const user = await User.findById(id).select("-password");
    if (!user) {
      console.log("❌ User not found");
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ Found user:", user.email);

    const addresses = await Address.find({ user: user._id });
    console.log("🏠 Addresses:", addresses.length);

    const orders = await Order.find({ user: user._id });
    console.log("🛒 Orders:", orders.length);

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        createdAt: user.createdAt,
      },
      addresses,
      orders: orders.map((order) => ({
        id: order._id,
        items: order.items,
        total: order.totalAmount || order.total,
        status: order.status,
        paymentStatus: order.paymentStatus,
        createdAt: order.createdAt,
      })),
    });
  } catch (err) {
    console.error("🔥 Internal server error in getUserProfileByAdmin:", err);
    res
      .status(500)
      .json({ message: "Failed to fetch user profile", error: err.message });
  }
};
