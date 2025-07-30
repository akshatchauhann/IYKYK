/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import {
  Heart,
  ShoppingBag,
  Check,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Share2,
  X,
  Star,
  Minus,
  Plus,
  Eye,
  Ruler,
  Shield,
  Truck,
  RotateCcw,
  MapPin,
  Calendar,
  MessageCircle,
  Award,
  Clock,
  Download,
} from "lucide-react";
import { useCart } from "../components/common/Addtocart"; // ✅ adjust path as needed
import { useWishlist } from "../components/common/Addtowishlist"; // ✅ adjust path as needed
import { motion, AnimatePresence } from "framer-motion";
import { useNotifications } from "../components/common/NotificationContext";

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
  const { user } = useAuth();
  const { showWarning } = useNotifications();

  const { id } = useParams();
  const location = useLocation();
  const initialArtwork = location.state?.artwork || null;

  const imageRef = useRef(null);

  const [product, setProduct] = useState(initialArtwork);
  const [isLoading, setIsLoading] = useState(!initialArtwork);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(getStoredWishlist());
  const [localLoading, setLocalLoading] = useState(false);

  // Added missing state variables
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [selectedImage, setSelectedImage] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [activeTab, setActiveTab] = useState("details");

  // Example tabs array, adjust icons as needed
  const tabs = [
    { id: "details", name: "Details", icon: () => <></> },
    { id: "artist", name: "Artist", icon: () => <></> },
    { id: "reviews", name: "Reviews", icon: () => <></> },
    { id: "shipping", name: "Shipping", icon: () => <></> },
  ];

  const isFavorited = wishlist.has(id);

  const {
    addToCart,
    loading: cartLoading,
    error: cartError,
    getCart,
  } = useCart();

  const { getWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await getWishlist();
        const productIds = new Set(
          (res.items || [])
            .filter((item) => item.product?._id)
            .map((item) => item.product._id)
        );
        setWishlist(productIds);
      } catch (err) {
        console.error("Failed to fetch wishlist:", err);
      }
    };
    fetchWishlist();
  }, []);

  const navigate = useNavigate();
  const [addedToCart, setAddedToCart] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  const [buttonState, setButtonState] = useState("add"); // "add" or "added"

  const handleAddToCart = async () => {
    setLocalLoading(true);
    await addToCart(); // existing function
    // setLocalLoading(false);
    setButtonState("added");
  };

  useEffect(() => {
    if (initialArtwork) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `https://gurugramartco-156182032376.asia-south2.run.app/products/${id}`
        );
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

  useEffect(() => {
    if (!product?.category) return;

    const fetchRelatedProducts = async () => {
      try {
        const res = await fetch(
          `https://gurugramartco-156182032376.asia-south2.run.app/products?category=${encodeURIComponent(
            product.category.main
          )}`
        );
        if (!res.ok) throw new Error("Failed to fetch related products.");
        const data = await res.json();

        // Optional: filter out the current product
        const filtered = data.filter(
          (p) => p._id !== (product._id || product.id)
        );
        setRelatedProducts(filtered);
      } catch (err) {
        console.error("Related products fetch error:", err.message);
      }
    };

    fetchRelatedProducts();
  }, [product?.category.main]);

  // Added handleImageZoom function
  const handleImageZoom = (e) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const toggleFavorite = async () => {
    try {
      setLocalLoading(true);
      if (wishlist.has(id)) {
        await removeFromWishlist(id);
        setWishlist((prev) => {
          const updated = new Set(prev);
          updated.delete(id);
          return updated;
        });
      } else {
        await addToWishlist(id);
        setWishlist((prev) => new Set(prev).add(id));
      }
    } catch (err) {
      console.error("Wishlist toggle failed:", err);
    } finally {
      setLocalLoading(false);
    }
  };

  if (isLoading) return <div className="text-center py-20">Loading...</div>;
  if (error)
    return <div className="text-center text-red-500 py-20">{error}</div>;
  if (!product) return null;

  const shareProduct = (platform) => {
    if (!product) return;

    const productUrl = `${window.location.origin}/product/${
      product._id || product.id
    }`;
    const title = encodeURIComponent(product.name || "Check out this artwork!");
    const imageUrl = encodeURIComponent(product.images?.[0] || "");
    const description = encodeURIComponent(
      product.description?.slice(0, 150) || ""
    );

    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${productUrl}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${productUrl}&text=${title}`;
        break;
      case "pinterest":
        shareUrl = `https://pinterest.com/pin/create/button/?url=${productUrl}&media=${imageUrl}&description=${description}`;
        break;
      case "email":
        shareUrl = `mailto:?subject=${title}&body=${description}%0A${productUrl}`;
        break;
      case "copy":
        navigator.clipboard.writeText(productUrl).then(() => {
          alert("Link copied to clipboard!");
        });
        return;
      default:
        return;
    }

    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const handleFavoriteClick = () => {
    if (!user) {
      showWarning("Please log in first");
      navigate("/login");
      return;
    }
    toggleFavorite(); // ✅ if user is logged in, toggle favorite
  };

  return (
    <main className="min-h-screen bg-stone-50">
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
              to={`/shop?category=${product.category.main}`}
              className="hover:text-amber-600 transition-colors"
            >
              {product.category?.main}
            </Link>
            <span>/</span>
            <span className="text-stone-800">{product.name}</span>
          </nav>
        </div>
      </section>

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
                  alt={product.name}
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
                      alt={`${product.name} view ${index + 1}`}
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
                    {product.name}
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
                  onClick={handleFavoriteClick}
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
              <div className="grid grid-cols-2 gap-4 mb-8 bg-stone-50 rounded-lg">
                <div>
                  <div className="text-xs font-semibold text-white">
                    {product.stock > 5 ? (
                      <span className="bg-green-600 px-2 py-1 rounded-sm shadow-sm">
                        In stock
                      </span>
                    ) : (
                      <span className="bg-red-600 px-2 py-1 rounded-sm shadow-sm">
                        Only {product.stock} left
                      </span>
                    )}
                  </div>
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
                {/* <button
                  onClick={() => addToCart(product._id, quantity)}
                  className="w-full py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-3 bg-amber-600 text-white hover:bg-amber-700"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>{localLoading ? "Adding..." : "Add to Cart"}</span>
                </button> */}
                <div className="relative w-full h-14">
                  <AnimatePresence mode="wait">
                    {!addedToCart ? (
                      <motion.button
                        key="add"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                        onClick={async () => {
                          try {
                            // await addToCart(product?._id, 1); // Use product ID

                            await addToCart(product?._id, quantity); // Use selected quantity

                            setAddedToCart(true); // change button
                          } catch (e) {
                            console.error("Add to cart failed:", e);
                          }
                        }}
                        className="absolute inset-0 w-full h-full flex items-center justify-center bg-amber-600 text-white rounded-lg space-x-2 hover:bg-amber-700"
                      >
                        <ShoppingBag className="w-5 h-5" />
                        <span>Add to Cart</span>
                      </motion.button>
                    ) : (
                      <motion.button
                        key="go"
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                        onClick={() => navigate("/cart")}
                        className="absolute inset-0 w-full h-full flex items-center justify-center bg-green-600 text-white rounded-lg space-x-2 hover:bg-green-700"
                      >
                        <ShoppingBag className="w-5 h-5" />
                        <span>Go to Cart</span>
                      </motion.button>
                    )}
                  </AnimatePresence>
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
                    <span className="font-medium text-sm sm:text-base">
                      {tab.name}
                    </span>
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
                      <h3 className="font-serif text-lg sm:text-xl text-stone-800 text-center mb-4">
                        {product.artist}
                      </h3>
                    </div>
                  </div>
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
                {/* Shipping Info - Full width now */}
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
                          All artworks are professionally packaged with archival
                          materials and protective wrapping to ensure safe
                          delivery.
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
                          All shipments are fully insured for the purchase price
                          and require signature confirmation upon delivery.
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
                          Orders are processed within 1–2 business days. You'll
                          receive a tracking number once your order ships.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Return Policy */}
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
            {relatedProducts.length > 0 ? (
              relatedProducts.map((item) => (
                <Link
                  key={item._id || item.id}
                  to={`/product/${item._id || item.id}`}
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
                    <p className="text-sm sm:text-base text-stone-600 mb-3">
                      {item.artist}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg sm:text-xl font-medium text-stone-800">
                        ₹{item.price.toLocaleString()}
                      </span>
                      <span className="px-2 py-1 bg-stone-100 text-stone-700 text-xs rounded-full">
                        {item.category.main}
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-center col-span-full text-stone-500">
                No related artworks found.
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Image Modal - Just the image with minimal controls */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Main Image */}
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />

              {/* Close Button */}
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full shadow-lg hover:bg-black/70 transition-all duration-300 text-white"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation arrows for multiple images */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setSelectedImage((prev) =>
                        prev > 0 ? prev - 1 : product.images.length - 1
                      )
                    }
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full shadow-lg hover:bg-black/70 transition-all duration-300 text-white"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() =>
                      setSelectedImage((prev) =>
                        prev < product.images.length - 1 ? prev + 1 : 0
                      )
                    }
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full shadow-lg hover:bg-black/70 transition-all duration-300 text-white"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Image counter */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                  {selectedImage + 1} / {product.images.length}
                </div>
              )}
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
                  <span className="font-medium text-sm sm:text-base">
                    Facebook
                  </span>
                </button>

                <button
                  onClick={() => shareProduct("twitter")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-sky-500 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">
                    Twitter
                  </span>
                </button>

                <button
                  onClick={() => shareProduct("pinterest")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-600 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">
                    Pinterest
                  </span>
                </button>

                <button
                  onClick={() => shareProduct("email")}
                  className="flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-stone-600 rounded-full flex-shrink-0"></div>
                  <span className="font-medium text-sm sm:text-base">
                    Email
                  </span>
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
    </main>
  );
};
export default ProductDetailPage;
