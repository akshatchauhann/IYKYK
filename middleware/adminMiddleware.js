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

<<<<<<< HEAD
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // 🔐 Role check
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    req.admin = user; // Attach the verified admin user
=======
    if (!user || user.role !== "admin") {
      return res.status(401).json({ message: "Admin not found" });
    }

    req.admin = user; // ✅ Attach admin to request
>>>>>>> 74dad7b0b17ea0fe40ac8ca7646980bcd7b2ea6a
    next();
  } catch (err) {
    console.error("Admin Auth Error:", err.message);
    return res
      .status(403)
      .json({ message: "Invalid or expired token for admin" });
  }
};

module.exports = protectAdmin;
