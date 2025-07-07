const express = require("express");
const router = express.Router();
const {
  initOrder,
  addShipping,
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
} = require("../controller/orderController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/", authMiddleware, createOrder);
router.get("/", authMiddleware, getMyOrders);
router.get("/:id", authMiddleware, getOrderById);

router.get("/all", adminMiddleware, getAllOrders); // Admin

//  Create order token
router.post("/init", authMiddleware, initOrder);

// Add shipping to order
router.patch("/:orderId/shipping", authMiddleware, addShipping);

module.exports = router;
