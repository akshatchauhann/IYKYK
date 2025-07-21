const Product = require("../models/productModel");
const Fuse = require("fuse.js");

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
    const { name, description, price, discount, artist, category, stock } =
      req.body;

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one image is required" });
    }

    const imageUrls = req.files.map((file) => file.path); // Cloudinary URLs

    const newProduct = await Product.create({
      name,
      description,
      price,
      discount,
      artist,
      category: {
        main: req.body.category_main,
        sub: req.body.category_sub,
      },
      stock,
      images: imageUrls,
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product:", err);
    res
      .status(400)
      .json({ message: "Error creating product", error: err.message });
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

exports.getCategories = async (req, res) => {
  try {
    const categories = await Product.aggregate([
      {
        $sort: { createdAt: -1 } // So $first gives the most recent product
      },
      {
        $group: {
          _id: "$category.main",
          subcategories: { $addToSet: "$category.sub" },
          sampleImage: { $first: "$images" }, // Get image from latest product
          count: { $sum: 1 } // Count products per category
        },
      },
      {
        $project: {
          _id: 0,
          name: "$_id",
          slug: { $toLower: "$_id" },
          subcategories: 1,
          image: { $arrayElemAt: ["$sampleImage", 0] },
          count: 1,
        },
      },
    ]);

    res.status(200).json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Failed to fetch categories" });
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

exports.searchProducts = async (req, res) => {
  const query = req.query.query?.trim();
  if (!query) {
    return res.status(400).json({ message: "Missing search query" });
  }

  try {
    // Fetch all products (optional: add limit or pagination)
    const products = await Product.find();

    // Fuse.js fuzzy search setup
    const fuse = new Fuse(products, {
      keys: ["name", "artist", "description", "category.main", "category.sub"],
      threshold: 0.4, // lower is stricter, higher is more fuzzy
    });

    const result = fuse.search(query);
    const matchedProducts = result.map((r) => r.item);

    res.json(matchedProducts);
  } catch (err) {
    res.status(500).json({ message: "Search failed", error: err.message });
  }
};
