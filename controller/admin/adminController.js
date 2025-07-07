const User = require("../../models/userModel"); // ✅ MUST be the user model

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

    /* ---------- 1. Basic field validation ---------- */
    if (!email || !password) {
      console.log("Missing email or password");
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    /* ---------- 2. Look‑up account ---------- */
    const user = await User.findOne({ email }).select("+password"); // make sure password is selected
    if (!user) {
      console.log("User not found for email:", email);
      return res.status(404).json({ message: "Account not found" });
    }

    /* ---------- 3. Enforce admin role ---------- */
    if (user.role !== "admin") {
      console.log("User role is not admin:", user.role);
      return res.status(403).json({ message: "Access denied: not an admin" });
    }
    console.log("Plain password received:", password);
    console.log("Stored hashed password:", user.password);
    /* ---------- 4. Verify password ---------- */
    const isMatch = await user.comparePassword(password); // uses schema method
    console.log("Password match result:", isMatch);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    /* ---------- 5. Sign JWT ---------- */
    if (!process.env.JWT_SECRET) {
      throw new Error("Missing JWT_SECRET env variable");
    }
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false, // Set to true in production
      sameSite: "Lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    /* ---------- 6. Send cookie + response ---------- */
    res.cookie("accessToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // set true in production (HTTPS)
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: "Admin login successful",
      user: {
        id: user._id,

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
      error: err.message, // remove in production if you don’t want to expose details
    });
  }
};
