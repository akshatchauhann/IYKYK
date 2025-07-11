const { addToCart, bulkAddToCart } = require("../controller/cartController");

const express = require("express");
const router = express.Router();
const {
  getCart,
  removeFromCart,
  clearCart,
  updateCartItem,
  applyCoupon,
  getCartSummary,
} = require("../controller/cartController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getCart);
router.post("/add", authMiddleware, addToCart);
router.post("/bulkadd", authMiddleware, bulkAddToCart);
router.delete("/remove", authMiddleware, removeFromCart);
router.delete(
  "/remove/:productId",
  authMiddleware,
  (req, res, next) => {
    console.log("🧹 DELETE /cart/remove hit with:", req.params.productId);
    next();
  },
  removeFromCart
);

router.delete("/clear", authMiddleware, clearCart);
router.put("/update", authMiddleware, updateCartItem);
router.post("/coupon", authMiddleware, applyCoupon);
router.get("/summary", authMiddleware, getCartSummary);

module.exports = router;
