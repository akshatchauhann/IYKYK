const jwt = require("jsonwebtoken");
const Admin = require("../models/adminModel");

const protectAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken; // 🔥 Get token from cookies

    if (!token) {
      return res.status(401).json({ message: "Not authenticated as admin" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id).select("-password");

    if (!admin) {
      return res.status(401).json({ message: "Admin not found" });
    }

    req.admin = admin; // ✅ Attach admin to request
    next();
  } catch (err) {
    console.error("Admin Auth Error:", err.message);
    return res
      .status(403)
      .json({ message: "Invalid or expired token for admin" });
  }
};

module.exports = { protectAdmin };
