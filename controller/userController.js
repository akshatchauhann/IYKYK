const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const { sendOtpEmail, sendEmail } = require("../services/notificationService");
const otpStore = require("../utils/otpStore");
const connectedUsers = require("../services/connectedUsers");

// 🔐 JWT Token Generator
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};
``;
// 📩 Step 1: Send OTP to Email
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
    otpStore.set(email, otp);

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

// ✅ Step 2: Verify OTP + Register User
exports.verifyOtpAndRegister = async (req, res) => {
  try {
    const { email, otp, name, password } = req.body;

    const isValid = otpStore.isValid(email, otp);

    if (!isValid) {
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
    otpStore.remove(email);

    // ✅ Notify Admin via Email
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: "👤 New User Registered",
      html: `
        <h3>New User Registered</h3>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Registered At:</strong> ${new Date().toLocaleString()}</p>
      `,
    });

    // ✅ Notify Admin via WebSocket
    const notifyAdmins = req.app.get("notifyAdmins");
    notifyAdmins({
      type: "user",
      message: `👤 New user registered: ${user.name}`,
      userId: user._id,
      userName: user.name,
      userEmail: user.email,
    });

    // Generate JWT token
    const token = generateToken(user);

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Notify the user via socket if connected
    const io = req.app.get("io");
    const socketId = connectedUsers.getSocketId(user._id);
    if (socketId) {
      io.to(socketId).emit("receive-notification", {
        message: `Hi ${user.name}, your registration is successful 🎉`,
      });
    }

    res.status(201).json({
      message: "User registered successfully",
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

// 🔐 Step 3: Login with Email & Password
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

// 🚪 Step 4: Logout
exports.logout = (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
    res.json({ message: "Logged out successfully" });
  } catch {
    res.status(500).json({ message: "Logout failed" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, email, phone, password } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check if user is changing email
    if (email && email !== user.email) {
      const otp = Math.floor(100000 + Math.random() * 900000);
      otpStore.set(user.email, otp); // store OTP against current email

      // Send OTP to current email
      await sendEmail({
        to: user.email,
        subject: "Email Change Verification",
        html: `Your OTP to confirm email change is ${otp}. It is valid for 10 minutes.`,
      });

      return res.status(200).json({
        message: "OTP sent to your current email. Please verify to proceed.",
        step: "verify-email-change",
      });
    }

    // Proceed with regular updates
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (password) user.password = password;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Profile update failed", error: err.message });
  }
};

exports.verifyEmailChangeOtp = async (req, res) => {
  try {
    const userId = req.user._id;
    const { otp, newEmail } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    console.log("user.email =", user.email);
    console.log("OTP submitted =", otp);
    console.log("OTP stored =", otpStore.get(user.email));

    const isValid = otpStore.isValid(user.email, otp);
    if (!isValid) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // Check if newEmail already exists
    const existing = await User.findOne({ email: newEmail });
    if (existing) {
      return res.status(400).json({ message: "This email is already in use" });
    }

    const oldEmail = user.email;

    user.email = newEmail;
    await user.save();
    otpStore.remove(oldEmail); // clear OTP

    res.json({
      message: "Email updated successfully",
      email: user.email,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "OTP verification failed", error: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = req.user;

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        addresses: user.addresses,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user info" });
  }
};

exports.getAll = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
};
