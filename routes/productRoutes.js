const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  deleteProduct,
  updateProduct,
  createProduct,
  createProductReview,
  getTopProducts,
} = require("../controller/productController");
const { authMiddleware } = require("../middleware/authMiddleware");
const { adminMiddleware } = require("../middleware/adminMiddleware");

router.get("/", getProducts);
router.get("/:id", getProductById);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);
router.post("/", authMiddleware, adminMiddleware, createProduct);
router.post("/:id/reviews", authMiddleware, createProductReview);
