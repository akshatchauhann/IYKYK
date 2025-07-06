const Product = require("../models/productModel");

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Error fetching product" });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, artist } = req.body;

    // Basic validation
    if (!name || !description || !price || !category || !stock) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Validate price and stock as numbers
    if (isNaN(price) || isNaN(stock)) {
      return res.status(400).json({ message: "Price and stock must be numbers" });
    }

    // Handle single image from req.file
    let images = [];
    if (req.file) {
      images = [{ url: req.file.path }];
    }

    const newProduct = await Product.create({
      name,
      description,
      price: Number(price),
      category,
      stock: Number(stock),
      artist,
      images,
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(400).json({ message: "Error creating product", error: err.message });
  }
};



exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating product" });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(400).json({ message: "Error deleting product" });
  }
};

exports.createProductReview = async (req, res) => {
  res.status(501).json({ message: "createProductReview not implemented yet" });
};
