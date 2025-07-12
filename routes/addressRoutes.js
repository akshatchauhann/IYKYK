const express = require("express");
const {
  getUserAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  getAddressesByUserId,
} = require("../controller/addressController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getUserAddresses);
router.post("/", authMiddleware, addAddress);
router.put("/:id", authMiddleware, updateAddress);
router.delete("/:id", authMiddleware, deleteAddress);

module.exports = router;
