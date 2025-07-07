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
<<<<<<< HEAD
    const { name, description, price, discount, artist, category, stock } =
      req.body;

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one image is required" });
    }

    const imageUrls = req.files.map((file) => file.path); // Cloudinary URLs
=======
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
>>>>>>> 74dad7b0b17ea0fe40ac8ca7646980bcd7b2ea6a

    const newProduct = await Product.create({
      name,
      description,
<<<<<<< HEAD
      price,
      discount,
      artist,
      category,
      stock,
      images: imageUrls,
=======
      price: Number(price),
      category,
      stock: Number(stock),
      artist,
      images,
>>>>>>> 74dad7b0b17ea0fe40ac8ca7646980bcd7b2ea6a
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product:", err);
<<<<<<< HEAD
    res
      .status(400)
      .json({ message: "Error creating product", error: err.message });
  }
};

// Update product and optionally replace images
=======
    res.status(400).json({ message: "Error creating product", error: err.message });
  }
};



>>>>>>> 74dad7b0b17ea0fe40ac8ca7646980bcd7b2ea6a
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
      { new: true }
    );

    res.json(updatedProduct);
  } catch (err) {
    console.error("Error updating product:", err);
    res
      .status(400)
      .json({ message: "Error updating product", error: err.message });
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
