const express = require("express");
const router = express.Router();
const {
  getAll,
  getMe,
  login,
  logout,
  sendOtp,
  verifyOtpAndRegister,
  verifyEmailChangeOtp,
  updateProfile,
} = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");
const protectAdmin = require("../middleware/adminMiddleware");

router.post("/register/send-otp", sendOtp); // Step 1
router.post("/register/verify", verifyOtpAndRegister); // ✅
router.post("/login", login); // Step 3
router.post("/verify-email-change", authMiddleware, verifyEmailChangeOtp);
router.post("/logout", logout);
router.get("/me", authMiddleware, getMe); // ✅ correct
router.get("/getAll", protectAdmin, getAll);
router.put("/update", authMiddleware, updateProfile);

module.exports = router;
