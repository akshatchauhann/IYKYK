const express = require("express");
const router = express.Router();
const { uploadSingleImage, uploadMultipleImages } = require("../utils/multer");
const {
  getAllProducts,
  getProductById,
  getCategories,
  deleteProduct,
  updateProduct,
  createProduct,
  searchProducts,
  createProductReview,
} = require("../controller/productController");

const authMiddleware = require("../middleware/authMiddleware");
const protectAdmin = require("../middleware/adminMiddleware");

router.get("/", getAllProducts);
router.get("/categories", getCategories);
router.get("/search", searchProducts);
router.get("/:id", getProductById);
router.delete("/:id", protectAdmin, deleteProduct);
router.post(
  "/",

  protectAdmin,
  uploadMultipleImages,
  createProduct
);
router.put("/:id", protectAdmin, uploadMultipleImages, updateProduct);
router.post("/:id/reviews", authMiddleware, createProductReview);

module.exports = router;
