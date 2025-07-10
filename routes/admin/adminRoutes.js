const express = require("express");
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  getUserProfileByAdmin,
} = require("../../controller/admin/adminController");
const protectAdmin = require("../../middleware/adminMiddleware");

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/profile/:id", protectAdmin, getUserProfileByAdmin);

module.exports = router;
