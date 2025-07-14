const Product = require("../models/productModel");

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Error fetching products" });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ message: "Error fetching product" });
  }
};

// Create product with multiple images
exports.createProduct = async (req, res) => {
  try {
    // Destructure all fields from the new product model
    const {
      title,
      description,
      price,
      originalPrice,
      category,
      artist,
      availability,
      sku,
      dimensions,
      medium,
      specifications,
      reviews, // Assuming reviews and artist_info might be partially provided or set to defaults
      artist_info,
      shipping,
    } = req.body;

    // Basic validation for required fields
    if (!title || !description || !price || !category || !artist || !sku) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Handle image uploads
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "At least one image is required" });
    }
    const imageUrls = req.files.map((file) => file.path); // Cloudinary URLs

    // Create a new product instance
    const newProduct = await Product.create({
      title,
      description,
      price,
      originalPrice,
      category,
      images: imageUrls,
      artist,
      availability,
      sku,
      dimensions,
      medium,
      specifications,
      reviews,
      artist_info,
      shipping,
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(400).json({ message: "Error creating product", error: err.message });
  }
};

// Update product and optionally replace images
exports.updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // If new images are uploaded, replace the image list
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map((file) => file.path);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true } // Ensure validators run on update
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(400).json({ message: "Error updating product", error: err.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(400).json({ message: "Error deleting product" });
  }
};

// Stub for review creation
exports.createProductReview = async (req, res) => {
  res.status(501).json({ message: "createProductReview not implemented yet" });
};
