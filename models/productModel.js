const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, "Stock count is required"],
      min: [0, "Stock cannot be negative"],
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      main: { type: String, required: true },
      sub: { type: String, required: true },
    },

    images: {
      type: [String], // ✅ array of strings
      required: true,
    },

    artist: {
      type: String,
      required: [true, "Artist name is required"],
    },

    discount: {
      type: Number,
      max: [100, "Discount cannot exceed 100%"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
