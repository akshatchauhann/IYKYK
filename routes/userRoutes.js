const express = require("express");
const router = express.Router();
const {
  sendOtp,
  verifyOtpAndRegister,
  login,
  logout,
  updateProfile,
  getMe,
  getAll,
} = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");
const protectAdmin = require("../middleware/adminMiddleware");

router.post("/register/send-otp", sendOtp); // Step 1
router.post("/register/verify", verifyOtpAndRegister); // Step 2
router.post("/login", login); // Step 3
router.post("/logout", logout);
router.get("/me", authMiddleware, getMe);
router.get("/getAll", protectAdmin, getAll);
router.put("/update", authMiddleware, updateProfile);

module.exports = router;
