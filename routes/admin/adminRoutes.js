const express = require("express");
const {
  loginAdmin,
  getAdminProfile,
} = require("../controllers/adminController");

const { protectAdmin } = require("../../middleware/authMiddleware");

const router = express.Router();

router.post("/login", loginAdmin);

router.get("/profile", protectAdmin, getAdminProfile);

module.exports = router;
