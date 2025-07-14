const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  id: String,
  author: String,
  rating: Number,
  title: String,
  content: String,
  date: Date,
  verified: Boolean,
  images: [String],
  helpful: Number,
});

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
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
    originalPrice: {
      type: Number,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Painting", "Photography", "Drawing", "Poster", "Maps", "Sculpture"],
    },
    images: {
      type: [String],
      required: true,
    },
    artist: {
      type: String,
      required: [true, "Artist name is required"],
    },
    availability: {
      type: String,
      default: "In Stock",
    },
    sku: {
      type: String,
      required: true,
      unique: true,
    },
    dimensions: {
      width: Number,
      height: Number,
    },
    medium: {
      type: String,
    },
    specifications: {
      type: Map,
      of: String,
    },
    reviews: {
      average: Number,
      count: Number,
      breakdown: {
        5: Number,
        4: Number,
        3: Number,
        2: Number,
        1: Number,
      },
      featured: [reviewSchema],
    },
    artist_info: {
      name: String,
      avatar: String,
      location: String,
      experience: String,
      bio: String,
      exhibitions: [String],
      awards: [String],
    },
    shipping: {
      standard: {
        time: String,
        price: Number,
      },
      express: {
        time: String,
        price: Number,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
