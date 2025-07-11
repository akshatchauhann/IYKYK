const mongoose = require("mongoose");
const Cart = require("../models/cartModel");
const Product = require("../models/productModel");

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );
    if (!cart) {
      return res.json({ items: [], totalAmount: 0 });
    }
    res.json(cart);
  } catch (err) {
    console.error("getCart error:", err);
    res.status(500).json({ message: "Error fetching cart" });
  }
};

/* --------------------------------------------------
   POST /cart/add
   body: { productId, quantity }
--------------------------------------------------*/
exports.addToCart = async (req, res) => {
  try {
    let { productId, quantity = 1 } = req.body;
    productId = String(productId).trim();

    // Validate id & quantity
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID format" });
    }
    if (quantity < 1 || !Number.isInteger(quantity)) {
      return res
        .status(400)
        .json({ message: "Quantity must be a positive integer" });
    }

    // Ensure product exists
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Get or create cart
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    // Update or push item
    const existingItem = cart.items.find(
      (it) => it.product && it.product.equals(productId)
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        priceAtAddition: product.price,
      });
    }

    // Re‑calc total
    cart.totalAmount = cart.items.reduce(
      (sum, it) => sum + it.quantity * it.priceAtAddition,
      0
    );

    await cart.save();
    res.json({ message: "Product added to cart", cart });
  } catch (err) {
    console.error("addToCart error:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

exports.bulkAddToCart = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Items array is required and cannot be empty" });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    for (const item of items) {
      const { productId, quantity = 1 } = item;
      if (
        !mongoose.Types.ObjectId.isValid(productId) ||
        quantity < 1 ||
        !Number.isInteger(quantity)
      ) {
        continue; // Skip invalid entries
      }

      const product = await Product.findById(productId);
      if (!product) continue;

      const existingItem = cart.items.find(
        (it) => it.product && it.product.equals(productId)
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({
          product: productId,
          quantity,
          priceAtAddition: product.price,
        });
      }
    }

    cart.totalAmount = cart.items.reduce(
      (sum, it) => sum + it.quantity * it.priceAtAddition,
      0
    );

    await cart.save();
    res.json({ message: `${items.length} items added to cart`, cart });
  } catch (err) {
    console.error("bulkAddToCart error:", err);
    res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    let { productId } = req.params;
    productId = String(productId).trim();

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID format" });
    }

    const targetId = new mongoose.Types.ObjectId(productId);

    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const originalLength = cart.items.length;

    // ✅ Safe filtering to avoid undefined product or _id
    cart.items = cart.items.filter((item) => {
      return (
        item.product && item.product._id && !item.product._id.equals(targetId)
      );
    });

    if (cart.items.length === originalLength) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.quantity * item.priceAtAddition,
      0
    );

    await cart.save();
    res.json({ message: "Item removed from cart", cart });
  } catch (err) {
    console.error("🛑 removeFromCart error:", err);
    res
      .status(500)
      .json({ message: "Error removing item from cart", error: err.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = [];
    cart.totalAmount = 0;
    cart.updatedAt = Date.now();

    await cart.save();

    res.status(200).json({ message: "Cart cleared successfully", cart });
  } catch (err) {
    console.error("clearCart error:", err);
    res
      .status(500)
      .json({ message: "Error clearing cart", error: err.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (
      !mongoose.Types.ObjectId.isValid(productId) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return res
        .status(400)
        .json({ message: "Invalid product ID or quantity" });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((it) =>
      it.product.equals(new mongoose.Types.ObjectId(productId))
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    item.quantity = quantity;

    cart.totalAmount = cart.items.reduce(
      (sum, it) => sum + it.quantity * it.priceAtAddition,
      0
    );

    await cart.save();
    res.json({ message: "Cart updated", cart });
  } catch (err) {
    console.error("updateCartItem error:", err);
    res
      .status(500)
      .json({ message: "Error updating item", error: err.message });
  }
};

exports.applyCoupon = async (req, res) => {
  try {
    const { couponCode } = req.body;

    if (!couponCode) {
      return res.status(400).json({ message: "Coupon code is required" });
    }

    // 💡 Stub logic — Replace with real coupon logic
    const discount = 0.1; // 10% for now

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const discountedAmount = cart.totalAmount * (1 - discount);
    cart.totalAmount = Math.round(discountedAmount * 100) / 100;
    await cart.save();

    res.json({
      message: "Coupon applied successfully",
      discount,
      totalAfterDiscount: cart.totalAmount,
    });
  } catch (err) {
    console.error("applyCoupon error:", err);
    res
      .status(500)
      .json({ message: "Error applying coupon", error: err.message });
  }
};

exports.getCartSummary = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );

    if (!cart) {
      return res.json({ items: [], total: 0 });
    }

    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    res.json({
      totalItems,
      totalAmount: cart.totalAmount,
      itemCount: cart.items.length,
      estimatedTax: cart.totalAmount * 0.05, // fake 5% tax
    });
  } catch (err) {
    console.error("getCartSummary error:", err);
    res
      .status(500)
      .json({ message: "Error fetching summary", error: err.message });
  }
};
