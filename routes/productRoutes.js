const express = require("express");
const router = express.Router();
const upload = require("../utils/mutler");
const {
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct,
  createProduct,
  createProductReview,
} = require("../controller/productController");

const  authMiddleware  = require("../middleware/authMiddleware");
const protectAdmin  = require("../middleware/adminMiddleware");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.delete("/:id", authMiddleware, protectAdmin , deleteProduct);
router.post("/", authMiddleware, protectAdmin, upload.array("images", 5), createProduct);
router.put("/:id", authMiddleware, protectAdmin, upload.array("images", 5), updateProduct);
router.post("/:id/reviews", authMiddleware, createProductReview);

module.exports = router;
