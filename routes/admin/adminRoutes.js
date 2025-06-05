const express = require("express");
const {
  loginAdmin,
  getAdminProfile,
} = require("../../controller/admin/adminController");

const { protectAdmin } = require("../../middleware/adminMiddleware");

const router = express.Router();

router.post("/login", loginAdmin);

router.get("/profile", protectAdmin, getAdminProfile);

module.exports = router;
