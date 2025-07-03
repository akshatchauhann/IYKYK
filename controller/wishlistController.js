const Wishlist = require("../models/wishlistModel");
const Product = require("../models/productModel");

// ✅ 1. Get Wishlist
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate(
      "items.product"
    );
    if (!wishlist) {
      return res.status(200).json({ user: req.user._id, items: [] });
    }
    res.status(200).json(wishlist);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch wishlist", error: err.message });
  }
};

// ✅ 2. Add to Wishlist
exports.addToWishlist = async (req, res) => {
  const { productId } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = new Wishlist({
        user: req.user._id,
        items: [{ product: productId }],
      });
    } else {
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

// ✅ 3. Remove from Wishlist
exports.removeFromWishlist = async (req, res) => {
  const { productId } = req.params;

  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    wishlist.items = wishlist.items.filter(
      (item) => item.product.toString() !== productId
    );

    wishlist.updatedAt = Date.now();
    await wishlist.save();

    res
      .status(200)
      .json({ message: "Product removed from wishlist", wishlist });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to remove item", error: err.message });
  }
};

// ✅ 4. Clear Wishlist
exports.clearWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    wishlist.items = [];
    wishlist.updatedAt = Date.now();
    await wishlist.save();

    res.status(200).json({ message: "Wishlist cleared", wishlist });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to clear wishlist", error: err.message });
  }
};
