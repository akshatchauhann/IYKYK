const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken; // 🔥 Get token from cookies

    if (!token) {
      return res.status(401).json({ message: "Not authenticated as admin" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user || user.role !== "admin") {
      return res.status(401).json({ message: "Admin not found" });
    }

    req.admin = user; // ✅ Attach admin to request
    next();
  } catch (err) {
    console.error("Admin Auth Error:", err.message);
    return res
      .status(403)
      .json({ message: "Invalid or expired token for admin" });
  }
};
module.exports = protectAdmin ;
