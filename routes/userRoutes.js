const express = require("express");
const router = express.Router();
const {
  sendOtp,
  verifyOtpAndRegister,
  login,
  logout,
  updateProfile,
  getMe,
} = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register/send-otp", sendOtp); // Step 1
router.post("/register/verify", verifyOtpAndRegister); // Step 2
router.post("/login", login); // Step 3
router.post("/logout", logout);
router.get("/me", authMiddleware, getMe);
router.put("/update", authMiddleware, updateProfile);

module.exports = router;
