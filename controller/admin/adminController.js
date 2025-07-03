const User = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const otpStore = require("../../utils/otpStore");

// Allowed admin roles
const allowedRoles = ["admin", "superadmin"];

/**
 * Register Admin - with OTP and role
 */
exports.registerAdmin = async (req, res) => {
  try {
    const { email, otp, name, password, role } = req.body;

    // Check if role is valid for admin
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid admin role" });
    }

    // OTP verification
    const stored = otpStore.get(email);
    if (!stored || stored.otp !== otp) {
      return res.status(403).json({ message: "Invalid or expired OTP" });
    }

    // Check if admin already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Admin already registered" });
    }

    // Create new admin user
    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await newAdmin.save();

    // Create JWT
    const token = jwt.sign(
      { userId: newAdmin._id, role: newAdmin.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      message: "Admin registered successfully",
      user: { name: newAdmin.name, email: newAdmin.email, role: newAdmin.role },
      token,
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
    const { email, password, role } = req.body;

    const user = await User.findOne({ email });
    if (!user || !allowedRoles.includes(user.role)) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    if (user.role !== role) {
      return res
        .status(403)
        .json({ message: `Role mismatch. Found: ${user.role}` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set token in httpOnly cookie
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false, // set false for local development to allow cookie over http
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({
      message: "Admin login successful",
      user: { name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
};
