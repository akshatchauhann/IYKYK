const express = require("express");
const router = express.Router();
const {
  sendOtp,
  verifyOtpAndRegister,
  login,
} = require("../controller/userController");

router.post("/register/send-otp", sendOtp); // Step 1
router.post("/register/verify", verifyOtpAndRegister); // Step 2
router.post("/login", login); // Step 3

module.exports = router;
