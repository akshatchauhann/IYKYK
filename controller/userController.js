const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const { sendOtpEmail } = require("../services/notificationService");

// 🧠 In-memory OTP store (replace with Redis or Mongo for production)
const otpStore = new Map();

// 🔐 JWT Token Generator
const generateToken = (user) => {
  return jwt.sign(
    { _id: user._id, email: user.email },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// 📩 Step 1: Send OTP to email
exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists. Please login." });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(email, { otp, expiresAt: Date.now() + 10 * 60 * 1000 }); // 10 minutes

    const result = await sendOtpEmail(email, otp);
    if (!result.success) {
      return res
        .status(500)
        .json({ message: "Failed to send OTP", error: result.error });
    }

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send OTP", error: err.message });
  }
};

// ✅ Step 2: Verify OTP + Create user (Registration)
exports.verifyOtpAndRegister = async (req, res) => {
  try {
    const { email, otp, name, password } = req.body;

    const stored = otpStore.get(email);
    if (!stored || stored.otp !== otp || stored.expiresAt < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists. Please login." });
    }

    const user = new User({ email, name, password, addresses: [] });
    await user.save();

    otpStore.delete(email); // 🧹 clear used OTP

    const token = generateToken(user);
    const io = req.app.get("io"); // Access Socket.io instance
    const socketId = require("../services/connectedUsers").getSocketId(
      user._id
    ); // custom helper
    if (socketId) {
      io.to(socketId).emit("receive-notification", {
        message: `Hi ${user.name}, your registration is successful 🎉`,
      });
    }
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Registration failed", error: err.message });
  }
};

// 🔐 Step 3: Login via email/password
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};
