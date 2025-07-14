/* eslint-disable no-unused-vars */
<<<<<<< HEAD
import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Check,
  Loader2,
} from "lucide-react";
import { useCart } from "../components/common/Addtocart"; // ✅ Update the path if needed
=======
import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { Heart, ShoppingBag, Check, Loader2, ChevronLeft, ChevronRight, Maximize2, Share2, X, Star, Minus, Plus, Eye, Ruler, Shield, Truck, RotateCcw, MapPin, Calendar, MessageCircle, Award, Clock, Download } from "lucide-react";
import { useCart } from "../components/common/Addtocart"; // ✅ adjust path as needed
import { motion, AnimatePresence } from "framer-motion";
>>>>>>> 318402d2b9a243baf69bf57731abf6b1a18381e5

// ✅ Get wishlist from localStorage
const getStoredWishlist = () => {
  try {
    const stored = localStorage.getItem("wishlist");
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const initialArtwork = location.state?.artwork || null;

  const imageRef = useRef(null);

  const [product, setProduct] = useState(initialArtwork);
  const [isLoading, setIsLoading] = useState(!initialArtwork);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(getStoredWishlist());
<<<<<<< HEAD
  const [selectedImage, setSelectedImage] = useState(0);
=======
  const [localLoading, setLocalLoading] = useState(false);

  // Added missing state variables
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [selectedImage, setSelectedImage] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  // Example tabs array, adjust icons as needed
  const tabs = [
    { id: "details", name: "Details", icon: () => <></> },
    { id: "artist", name: "Artist", icon: () => <></> },
    { id: "reviews", name: "Reviews", icon: () => <></> },
    { id: "shipping", name: "Shipping", icon: () => <></> },
  ];

  const isFavorited = wishlist.has(id);
>>>>>>> 318402d2b9a243baf69bf57731abf6b1a18381e5

  const {
    addToCart,
    loading: cartLoading,
    error: cartError,
    getCart,
  } = useCart();

<<<<<<< HEAD
  const isFavorited = wishlist.has(id);
=======
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const cartData = await getCart();
        setCartItems(cartData.items || []);
      } catch (err) {
        console.error("Failed to fetch cart items:", err.message);
      }
    };
    fetchCartItems();
  }, [getCart]);

  const isInCart = product && cartItems.some(item => item.productId === (product._id || product.id));

>>>>>>> 318402d2b9a243baf69bf57731abf6b1a18381e5

  useEffect(() => {
    if (initialArtwork) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5005/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product.");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Added handleImageZoom function
  const handleImageZoom = (e) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleAddToCart = async () => {
    if (!product) return;

    try {
      await addToCart(product._id || product.id, quantity, {
        name: product.name || product.title,
        artist: product.artist,
        price: product.price,
        image: product.images?.[0],
      });
    } catch (err) {
      console.error("Add to cart failed:", err.message);
    }
  };

  const toggleFavorite = () => {
    const updated = new Set(wishlist);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(Array.from(updated)));
  };

  if (isLoading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center text-red-500 py-20">{error}</div>;
  if (!product) return null;

  return (
    <main className="min-h-screen bg-stone-50">
<<<<<<< HEAD
      <div className="container mx-auto px-4 max-w-6xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative w-full overflow-hidden rounded-lg shadow border">
              <img
                src={product.images?.[selectedImage]}
                alt={product.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded border-2 overflow-hidden transition-all duration-200 ${
                      selectedImage === index
                        ? "border-amber-600"
                        : "border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`thumb-${index}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-serif text-stone-800">
                  {product.title || product.name}
                </h1>
                <p className="text-stone-600 text-lg">by {product.artist}</p>
              </div>
              <button
                onClick={toggleFavorite}
                className={`p-2 rounded-full border transition-all duration-300 ${
                  isFavorited
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "bg-white border-stone-200 text-stone-600 hover:border-red-200 hover:text-red-600"
                }`}
              >
                <Heart
                  className={`w-6 h-6 ${isFavorited ? "fill-current" : ""}`}
                />
              </button>
            </div>

            <div className="text-2xl text-stone-800 font-semibold">
              ${product.price.toLocaleString()}
              {product.discount && product.discount > 0 && (
                <span className="text-sm text-red-600 ml-2">
                  -{product.discount}%
                </span>
              )}
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {product.description || "No description available."}
            </p>

            {/* Quantity Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-stone-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-stone-100 transition-colors"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-3">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-stone-100 transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-stone-600">
                Total: ${(product.price * quantity).toLocaleString()}
              </span>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={cartLoading}
              className={`w-full py-4 rounded-lg font-medium flex items-center justify-center space-x-3 ${
                cartLoading
                  ? "bg-stone-400 text-white cursor-not-allowed"
                  : "bg-amber-600 text-white hover:bg-amber-700"
              }`}
            >
              {cartLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
=======
       <section className="bg-white border-b border-stone-100">
        <div className="container mx-auto px-4 max-w-7xl py-4">
          <nav className="flex items-center space-x-2 text-sm text-stone-600">
            <Link to="/" className="hover:text-amber-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-amber-600 transition-colors">
              Shop
            </Link>
            <span>/</span>
            <Link
              to={`/shop?category=${product.category.toLowerCase()}`}
              className="hover:text-amber-600 transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-stone-800">{product.title}</span>
          </nav>
        </div>
      </section>
>>>>>>> 318402d2b9a243baf69bf57731abf6b1a18381e5

      <div className="container mx-auto px-4 max-w-7xl py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative group bg-white rounded-lg overflow-hidden shadow-sm border border-stone-100"
            >
              <div
                ref={imageRef}
                className="relative h-64 md:h-80 lg:h-96 overflow-hidden cursor-zoom-in"
                onMouseMove={handleImageZoom}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onClick={() => setShowImageModal(true)}
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    isZoomed ? "scale-150" : "scale-100"
                  }`}
                  style={
                    isZoomed
                      ? {
                          transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                        }
                      : {}
                  }
                />

                {/* Image Navigation */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage((prev) =>
                          prev > 0 ? prev - 1 : product.images.length - 1
                        );
                      }}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage((prev) =>
                          prev < product.images.length - 1 ? prev + 1 : 0
                        );
                      }}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Image Actions */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowImageModal(true);
                    }}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowShareModal(true);
                    }}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Sale Badge */}
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm tracking-wider rounded">
                    SALE
                  </div>
                )}
              </div>
            </motion.div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? "border-amber-600"
                        : "border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="font-serif text-4xl md:text-5xl font-light mb-4 text-stone-800 leading-tight">
                    {product.title}
                  </h1>
                  <Link
                    to={`/artists/${product.artist
                      .toLowerCase()
                      .replace(" ", "-")}`}
                    className="text-xl text-stone-600 hover:text-amber-700 transition-colors mb-4 inline-block"
                  >
                    by {product.artist}
                  </Link>
                </div>
                <button
                  onClick={toggleFavorite}
                  className={`p-3 rounded-full border transition-all duration-300 ${
                    isFavorited
                      ? "bg-red-50 border-red-200 text-red-600"
                      : "bg-white border-stone-200 text-stone-600 hover:border-red-200 hover:text-red-600"
                  }`}
                >
                  <Heart
                    className={`w-6 h-6 ${isFavorited ? "fill-current" : ""}`}
                  />
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
{[...Array(5)].map((_, i) => (
  <Star
    key={i}
    className={`w-5 h-5 ${
      i < Math.floor(product.reviews?.average ?? 0)
        ? "text-amber-400 fill-current"
        : "text-stone-300"
    }`}
  />
))}
                  </div>
<span className="text-amber-600 font-medium">
  {product.reviews?.average ?? 0}
</span>
<span className="text-stone-500">
  ({product.reviews?.count ?? 0} reviews)
</span>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm rounded-full">
                  {product.category}
                </span>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-2">
                  <span className="text-4xl font-serif text-stone-800">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-2xl text-stone-500 line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-green-600 font-medium">
                    You save $
                    {(product.originalPrice - product.price).toLocaleString()}
                  </p>
                )}
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-stone-50 rounded-lg">
                <div>
                  <p className="text-sm text-stone-600 mb-1">Availability</p>
                  <p className="font-medium text-green-600 flex items-center">
                    <Check className="w-4 h-4 mr-2" />
                    {product.availability}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-stone-600 mb-1">SKU</p>
                  <p className="font-medium text-stone-800">{product.sku}</p>
                </div>
                <div>
                  <p className="text-sm text-stone-600 mb-1">Dimensions</p>
                  <p className="font-medium text-stone-800">
{product.dimensions?.width ?? 0}" × {product.dimensions?.height ?? 0}"
                  </p>
                </div>
                <div>
                  <p className="text-sm text-stone-600 mb-1">Medium</p>
                  <p className="font-medium text-stone-800">{product.medium}</p>
                </div>
              </div>
            </motion.div>

            {/* Purchase Options */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-stone-200 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-stone-100 transition-colors"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-3 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-stone-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-stone-600">
                    Total: ${(product.price * quantity).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={addToCart}
                  className={`w-full py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-3 ${
                    isInCart
                      ? "bg-green-600 text-white"
                      : "bg-amber-600 text-white hover:bg-amber-700"
                  }`}
                >
                  {isInCart ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-4">
                  <button className="py-3 px-4 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 transition-colors flex items-center justify-center space-x-2">
                    <Eye className="w-5 h-5" />
                    <span>Virtual Preview</span>
                  </button>
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="py-3 px-4 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Ruler className="w-5 h-5" />
                    <span>Size Guide</span>
                  </button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-stone-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Shield className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-800 text-sm">
                      Authenticity
                    </p>
                    <p className="text-xs text-stone-600">Guaranteed</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-800 text-sm">
                      Free Shipping
                    </p>
                    <p className="text-xs text-stone-600">Orders over $1000</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <RotateCcw className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-stone-800 text-sm">
                      30-Day Returns
                    </p>
                    <p className="text-xs text-stone-600">Easy returns</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Product Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24"
        >
          {/* Tab Navigation - Made responsive */}
          <div className="border-b border-stone-200 mb-8">
            <nav className="flex flex-wrap space-x-2 sm:space-x-8 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-2 sm:px-0 border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-amber-600 text-amber-600"
                        : "border-transparent text-stone-600 hover:text-stone-800"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium text-sm sm:text-base">{tab.name}</span>
{tab.id === "reviews" && (
  <span className="bg-stone-200 text-stone-700 px-2 py-1 rounded-full text-xs">
    {product.reviews?.count ?? 0}
  </span>
)}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {/* Details Tab - Made responsive */}
            {activeTab === "details" && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8 sm:space-y-12"
              >
                {/* Description */}
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6">
                    Description
                  </h3>
                  <div className="prose prose-stone max-w-none">
                    {product.description
                      .split("\n\n")
                      .map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-stone-600 leading-relaxed mb-4 text-sm sm:text-base"
                        >
                          {paragraph}
                        </p>
                      ))}
                  </div>
                </div>

                {/* Specifications - Made responsive */}
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6">
                    Specifications
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:gap-6">
{Object.entries(product.specifications ?? {}).map(
  ([key, value]) => (
    <div
      key={key}
      className="flex flex-col sm:flex-row sm:justify-between py-3 border-b border-stone-100 space-y-1 sm:space-y-0"
    >
      <span className="font-medium text-stone-700 text-sm sm:text-base">
        {key}
      </span>
      <span className="text-stone-600 text-sm sm:text-base">{value}</span>
    </div>
  )
)}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Artist Tab - Made responsive */}
            {activeTab === "artist" && (
              <motion.div
                key="artist"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                  {/* Artist Photo and Basic Info - Responsive */}
                  <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-stone-100">
                      <img
                        src={product.artist_info.avatar}
                        alt={product.artist_info.name}
                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full mx-auto mb-4 sm:mb-6 object-cover"
                      />
                      <h3 className="font-serif text-lg sm:text-xl text-stone-800 text-center mb-4">
                        {product.artist_info.name}
                      </h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-stone-500 flex-shrink-0" />
                          <span className="text-stone-600">
                            {product.artist_info.location}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-stone-500 flex-shrink-0" />
                          <span className="text-stone-600">
                            {product.artist_info.experience}
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                        <button className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm">
                          View Profile
                        </button>
                        <button className="px-4 py-2 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50 transition-colors text-sm flex items-center justify-center">
                          <MessageCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Artist Biography and Achievements - Responsive */}
                  <div className="lg:col-span-2 space-y-6 sm:space-y-8">
                    <div>
                      <h4 className="font-serif text-lg sm:text-xl text-stone-800 mb-3 sm:mb-4">
                        Biography
                      </h4>
                      <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
                        {product.artist_info.bio}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-serif text-lg sm:text-xl text-stone-800 mb-3 sm:mb-4">
                        Notable Exhibitions
                      </h4>
                      <ul className="space-y-2">
                        {product.artist_info.exhibitions.map(
                          (exhibition, index) => (
                            <li
                              key={index}
                              className="flex items-start space-x-3"
                            >
                              <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-stone-600 text-sm sm:text-base">
                                {exhibition}
                              </span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-serif text-lg sm:text-xl text-stone-800 mb-3 sm:mb-4">
                        Awards & Recognition
                      </h4>
                      <ul className="space-y-2">
                        {product.artist_info.awards.map((award, index) => (
                          <li
                            key={index}
                            className="flex items-start space-x-3"
                          >
                            <Award className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                            <span className="text-stone-600 text-sm sm:text-base">{award}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Reviews Tab - Made responsive */}
            {activeTab === "reviews" && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 sm:space-y-8"
              >
                {/* Review Summary - Made responsive */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6">
                      Customer Reviews
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-4 sm:mb-6">
                      <div className="text-center sm:text-left">
                        <div className="text-3xl sm:text-4xl font-serif text-stone-800 mb-2">
                          {product.reviews.average}
                        </div>
                        <div className="flex items-center justify-center sm:justify-start space-x-1 mb-2">
{[...Array(5)].map((_, i) => (
  <Star
    key={i}
    className={`w-4 h-4 sm:w-5 sm:h-5 ${
      i < Math.floor(product.reviews?.average ?? 0)
        ? "text-amber-400 fill-current"
        : "text-stone-300"
    }`}
  />
))}
                        </div>
<p className="text-xs sm:text-sm text-stone-600">
  Based on {product.reviews?.count ?? 0} reviews
</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-stone-800 mb-4 text-sm sm:text-base">
                      Rating Breakdown
                    </h4>
                    <div className="space-y-3">
{[5, 4, 3, 2, 1].map((rating) => (
  <div
    key={rating}
    className="flex items-center space-x-3"
  >
    <span className="text-xs sm:text-sm text-stone-600 w-6 sm:w-8">
      {rating}★
    </span>
    <div className="flex-1 bg-stone-200 rounded-full h-2">
      <div
        className="bg-amber-500 h-2 rounded-full"
        style={{
          width: `${
            ((product.reviews?.breakdown?.[rating] ?? 0) /
              (product.reviews?.count ?? 1)) *
            100
          }%`,
        }}
      />
    </div>
    <span className="text-xs sm:text-sm text-stone-600 w-6 sm:w-8">
      {product.reviews?.breakdown?.[rating] ?? 0}
    </span>
  </div>
))}
                    </div>
                  </div>
                </div>

                {/* Individual Reviews - Made responsive */}
                <div className="space-y-4 sm:space-y-6">
                  <h4 className="font-serif text-lg sm:text-xl text-stone-800">
                    Recent Reviews
                  </h4>
{(product.reviews?.featured ?? []).map((review) => (
  <div
    key={review.id}
    className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-stone-100"
  >
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 space-y-2 sm:space-y-0">
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 mb-2">
          <h5 className="font-medium text-stone-800 text-sm sm:text-base">
            {review.author}
          </h5>
          {review.verified && (
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center space-x-1 w-fit">
              <Check className="w-3 h-3" />
              <span>Verified Purchase</span>
            </span>
          )}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 sm:w-4 sm:h-4 ${
                  i < review.rating
                    ? "text-amber-400 fill-current"
                    : "text-stone-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm text-stone-500">
            {new Date(review.date).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
    <h6 className="font-medium text-stone-800 mb-2 text-sm sm:text-base">
      {review.title}
    </h6>
    <p className="text-stone-600 leading-relaxed mb-4 text-sm sm:text-base">
      {review.content}
    </p>
    {review.images && (
      <div className="flex space-x-2 mb-4 overflow-x-auto">
        {review.images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Review image ${index + 1}`}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover cursor-pointer hover:opacity-75 transition-opacity flex-shrink-0"
          />
        ))}
      </div>
    )}
    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm">
      <button className="flex items-center space-x-1 text-stone-500 hover:text-stone-700 transition-colors w-fit">
        <span>Helpful ({review.helpful})</span>
      </button>
      <button className="text-stone-500 hover:text-stone-700 transition-colors w-fit">
        Reply
      </button>
    </div>
  </div>
))}
                </div>

                {/* Write Review Button */}
                <div className="text-center pt-4 sm:pt-6 border-t border-stone-200">
                  <button className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm sm:text-base">
                    Write a Review
                  </button>
                </div>
              </motion.div>
            )}

            {/* Shipping Tab - Made responsive */}
            {activeTab === "shipping" && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  {/* Shipping Options - Made responsive */}
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6">
                      Shipping Options
                    </h3>
                    <div className="space-y-3 sm:space-y-4">
                      {Object.entries(product.shipping).map(([key, option]) => (
                        <div
                          key={key}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border border-stone-200 rounded-lg space-y-2 sm:space-y-0"
                        >
                          <div>
                            <h4 className="font-medium text-stone-800 capitalize text-sm sm:text-base">
                              {key.replace("_", " ")} Shipping
                            </h4>
                            <p className="text-xs sm:text-sm text-stone-600">
                              {option.time}
                            </p>
                          </div>
                          <span className="font-medium text-stone-800 text-sm sm:text-base">
                            {option.price === 0 ? "FREE" : `${option.price}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Info - Made responsive */}
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6">
                      Shipping Information
                    </h3>
                    <div className="space-y-4 sm:space-y-6">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="p-2 sm:p-3 bg-blue-100 rounded-lg flex-shrink-0">
                          <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-stone-800 mb-2 text-sm sm:text-base">
                            Professional Packaging
                          </h4>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                            All artworks are professionally packaged with
                            archival materials and protective wrapping to ensure
                            safe delivery.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="p-2 sm:p-3 bg-green-100 rounded-lg flex-shrink-0">
                          <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-stone-800 mb-2 text-sm sm:text-base">
                            Fully Insured
                          </h4>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                            All shipments are fully insured for the purchase
                            price and require signature confirmation upon
                            delivery.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="p-2 sm:p-3 bg-amber-100 rounded-lg flex-shrink-0">
                          <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-stone-800 mb-2 text-sm sm:text-base">
                            Processing Time
                          </h4>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                            Orders are processed within 1-2 business days.
                            You'll receive a tracking number once your order
                            ships.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Return Policy - Made responsive */}
                <div className="bg-stone-50 rounded-lg p-4 sm:p-8">
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6">
                    Return Policy
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <h4 className="font-medium text-stone-800 mb-3 text-sm sm:text-base">
                        30-Day Returns
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        We offer a 30-day return policy for all original
                        artworks. Items must be returned in original condition
                        with certificate of authenticity.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-stone-800 mb-3 text-sm sm:text-base">
                        Return Process
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        Contact our customer service team to initiate a return.
                        We'll provide a prepaid return label for your
                        convenience.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Related Products - Made responsive */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 sm:mt-24"
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-stone-800 mb-6 sm:mb-8 text-center">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
           {product?.related_products?.length > 0 && product.related_products.map((item) => (
  <Link
    key={item.id}
    to={`/product/${item.id}`}
    className="group bg-white rounded-lg overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-all duration-500"
  >
    <div className="relative h-48 sm:h-64 overflow-hidden">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />
    </div>
    <div className="p-4 sm:p-6">
      <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-2 group-hover:text-amber-700 transition-colors">
        {item.title}
      </h3>
      <p className="text-sm sm:text-base text-stone-600 mb-3">{item.artist}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg sm:text-xl font-medium text-stone-800">
          ₹{item.price.toLocaleString()}
        </span>
        <span className="px-2 py-1 bg-stone-100 text-stone-700 text-xs rounded-full">
          {item.category}
        </span>
      </div>
    </div>
  </Link>
))}

          </div>
        </motion.div>
      </div>

      {/* Image Modal - Made responsive */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-6xl max-h-full w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.title}
                className="max-w-full max-h-full object-contain w-full"
              />
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal - Made responsive */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-lg p-4 sm:p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="font-serif text-lg sm:text-xl text-stone-800">
                  Share This Artwork
                </h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <button
                  onClick={() => shareProduct("facebook")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">Facebook</span>
                </button>

                <button
                  onClick={() => shareProduct("twitter")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-sky-500 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">Twitter</span>
                </button>

                <button
                  onClick={() => shareProduct("pinterest")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-600 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">Pinterest</span>
                </button>

                <button
                  onClick={() => shareProduct("email")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-stone-600 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">Email</span>
                </button>
              </div>

              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-stone-200">
                <button
                  onClick={() => shareProduct("copy")}
                  className="w-full flex items-center justify-center space-x-2 p-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm sm:text-base"
                >
                  <Download className="w-4 h-4" />
                  <span>Copy Link</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal - Made responsive */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowSizeGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-lg p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="font-serif text-lg sm:text-xl text-stone-800">
                  Size Guide
                </h3>
                <button
                  onClick={() => setShowSizeGuide(false)}
                  className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div className="text-center">
                  <h4 className="font-medium text-stone-800 mb-4 text-sm sm:text-base">
                    Artwork Dimensions
                  </h4>
                  <div className="bg-stone-50 rounded-lg p-4 sm:p-8">
                    <div className="border-2 border-dashed border-stone-300 rounded-lg p-4 sm:p-8 relative">
                      <div className="text-center">
                        <p className="text-xl sm:text-2xl font-serif text-stone-800 mb-2">
                          {product.dimensions.width}" ×{" "}
                          {product.dimensions.height}"
                        </p>
                        <p className="text-sm sm:text-base text-stone-600">
{((product.dimensions?.width ?? 0) * 2.54).toFixed(1)}cm ×{" "}
{((product.dimensions?.height ?? 0) * 2.54).toFixed(1)}cm)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <h4 className="font-medium text-stone-800 mb-3 text-sm sm:text-base">
                      Recommended Viewing Distance
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600">
                      For optimal viewing, stand 6-8 feet away from this
                      artwork. This distance allows you to appreciate both the
                      overall composition and the fine details of the brushwork.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-stone-800 mb-3 text-sm sm:text-base">
                      Wall Space Requirements
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Allow at least 6 inches of wall space on all sides for
                      proper visual breathing room. Consider the height of
                      furniture when planning placement.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default ProductDetailPage;
