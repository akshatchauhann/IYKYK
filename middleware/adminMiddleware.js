const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({ message: "Not authenticated as admin" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // 🔐 Role check
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    req.admin = user; // Attach the verified admin user
    next();
  } catch (err) {
    console.error("Admin Auth Error:", err.message);
    return res
      .status(403)
      .json({ message: "Invalid or expired token for admin" });
  }
};

module.exports = protectAdmin;
