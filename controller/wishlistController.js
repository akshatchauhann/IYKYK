// controllers/wishlistController.js
const Wishlist = require("../models/wishlistModel");
const Product = require("../models/productModel");

// Add a product to the wishlist
exports.addToWishlist = async (req, res) => {
  const { productId } = req.body;

  try {
    // ✅ Check if the product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    // Create wishlist if it doesn't exist
    if (!wishlist) {
      wishlist = new Wishlist({
        user: req.user._id,
        items: [{ product: productId }],
      });
    } else {
      // Prevent duplicate products
      const exists = wishlist.items.some(
        (item) => item.product.toString() === productId
      );

      if (exists) {
        return res.status(400).json({ message: "Product already in wishlist" });
      }

      wishlist.items.push({ product: productId });
    }

    wishlist.updatedAt = Date.now();
    await wishlist.save();

    res.status(200).json({ message: "Product added to wishlist", wishlist });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to add to wishlist", error: err.message });
  }
};
