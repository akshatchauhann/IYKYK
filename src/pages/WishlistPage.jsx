import React, { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Eye,
  Share2,
  Trash2,
  Star,
  ArrowUpDown,
  X,
  Clock,
  Loader2,
  Facebook,
  Instagram,
  Phone,
  Copy,
} from "lucide-react";

import { Link } from "react-router-dom";

// Import the common cart service and hook
import { useCart } from "../components/common/Addtocart"; // Adjust path as needed
import { useWishlist } from "../components/common/Addtowishlist";
// Import the notification hook
import { useNotifications } from "../components/common/NotificationContext"; // Adjust path as needed
import { useAuth } from "../context/authContext";

// API Configuration
const API_BASE_URL = "https://gurugramartco-156182032376.asia-south2.run.app";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showShareModal, setShowShareModal] = useState(false);
  const [loadingItems, setLoadingItems] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    addToCart,
    bulkAddToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();
  const { getWishlist, removeFromWishlist, removeMultipleFromWishlist } =
    useWishlist();

  const { isLoggedin } = useAuth();

  // Use the common notification system
  const {
    showCartNotification,
    showWishlistRemoveNotification,
    showSuccess,
    showError,
  } = useNotifications();

  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    if (!isLoggedin || fetched) {
      setError("You need to login to access your wishlist");
      return;
    }

    const fetchWishlistData = async () => {
      try {
        const res = await getWishlist();
        console.log("✅ Wishlist response:", res);

        (res.items || [])
          .filter((i) => i?.product) // skip unpopulated entries
          .map((i) => ({
            ...i.product,
            id: i.product._id,
          }));

        setFetched(true);
        setIsLoading(false);
      } catch (err) {
        console.error("❌ Error fetching wishlist:", err.message);
        setError(err.message);
      } finally {
        setIsLoading(false); // ✅ this will always run
      }
    };

    fetchWishlistData();
  }, []);

  const handleRemoveItem = async (productId) => {
    try {
      // Find the product info for the notification
      const product = wishlistItems.find((item) => item.id === productId);

      // Optimistically update the UI first
      setWishlistItems((prev) => prev.filter((item) => item.id !== productId));

      // Show loading state for this specific item
      setLoadingItems((prev) => new Set([...prev, productId]));

      // Make the API call
      await removeFromWishlist(productId);

      // Show success notification with product info
      showWishlistRemoveNotification(
        `"${product?.name || "Item"}" removed from wishlist`,
        {
          name: product?.name,
          artist: product?.artist,
          image: product?.images?.[0],
        }
      );
    } catch (err) {
      console.error("Error removing item from wishlist:", err);

      // Revert the optimistic update on error
      try {
        const res = await getWishlist();
        setWishlistItems(
          (res.items || [])
            .filter((i) => i.product)
            .map((i) => ({
              ...i.product,
              id: i.product._id || i._id,
            }))
        );
      } catch (fetchErr) {
        console.error(
          "Error fetching wishlist after failed removal:",
          fetchErr
        );
      }

      showError("Failed to remove item from wishlist");
    } finally {
      // Remove loading state
      setLoadingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }
  };

  const handleAddToCart = async (product) => {
    try {
      setLoadingItems((prev) => new Set([...prev, product.id]));
      await addToCart(product.id);

      // Show cart notification with product info
      showCartNotification(`"${product.name}" added to cart`, {
        name: product.name,
        artist: product.artist,
        image: product.images?.[0],
      });
    } catch (error) {
      console.error("Error adding item to cart:", error);
      showError("Failed to add item to cart");
    } finally {
      setLoadingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }
  };

  const sortOptions = [
    { id: "newest", name: "Recently Added" },
    { id: "oldest", name: "Oldest First" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "artist", name: "Artist A-Z" },
    { id: "title", name: "Title A-Z" },
  ];

  const sortedItems = useMemo(() => {
    return [...wishlistItems].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.addedDate) - new Date(a.addedDate);
        case "oldest":
          return new Date(a.addedDate) - new Date(b.addedDate);
        case "price-high":
          return b.price - a.price;
        case "price-low":
          return a.price - b.price;
        case "artist":
          return a.artist.localeCompare(b.artist);
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  }, [wishlistItems, sortBy]);

  const toggleSelection = useCallback((id) => {
    setSelectedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const addSelectedToCart = useCallback(async () => {
    if (selectedItems.size === 0) return;

    try {
      setLoadingItems(new Set(selectedItems));
      const selectedProducts = wishlistItems.filter((item) =>
        selectedItems.has(item.id)
      );

      for (const item of selectedProducts) {
        await addToCart(item.id);
      }

      setSelectedItems(new Set());
      showSuccess(
        `${selectedProducts.length} items added to cart successfully!`
      );
    } catch (error) {
      console.error("Error adding items to cart:", error);
      showError("Failed to add items to cart");
    } finally {
      setLoadingItems(new Set());
    }
  }, [selectedItems, wishlistItems, addToCart, showSuccess, showError]);

  const shareWishlist = useCallback(
    (platform) => {
      const url = window.location.href;
      const text = "Check out my art wishlist";

      switch (platform) {
        case "facebook":
          window.open(`https://facebook.com/sharer/sharer.php?u=${url}`);
          break;
        case "instagram":
          // Instagram doesn't support direct URL sharing, so copy to clipboard
          navigator.clipboard.writeText(url);
          showSuccess("Link copied! Share it in your Instagram story or post.");
          break;
        case "whatsapp":
          window.open(
            `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`
          );
          break;
        default:
          navigator.clipboard.writeText(url);
          showSuccess("Link copied to clipboard!");
      }
      setShowShareModal(false);
    },
    [showSuccess]
  );

  const getStatusBadgeClass = useCallback((availability) => {
    switch (availability) {
      case "In Stock":
        return "bg-green-100 text-green-800";
      case "Limited Edition":
        return "bg-amber-100 text-amber-800";
      default:
        return "bg-blue-100 text-blue-800";
    }
  }, []);

  const GridItem = ({ item, index }) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -20 }}
      transition={{ duration: 0.3 }}
      layout
      className="bg-white border border-stone-200 hover:border-stone-300 transition-all duration-300 group hover:shadow-lg"
    >
      <div className="relative">
        <img
          src={item.images?.[0]}
          alt={item.name}
          className="w-full h-64 object-cover"
        />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-3">
            <button
              onClick={() => handleAddToCart(item)}
              disabled={loadingItems.has(item.id)}
              className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingItems.has(item.id) ? (
                <Loader2 className="w-5 h-5 text-stone-800 animate-spin" />
              ) : (
                <ShoppingBag className="w-5 h-5 text-stone-800" />
              )}
            </button>
            <button className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
              <Eye className="w-5 h-5 text-stone-800" />
            </button>
            <button
              onClick={() => handleRemoveItem(item.id)}
              disabled={loadingItems.has(item.id)}
              className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingItems.has(item.id) ? (
                <Loader2 className="w-5 h-5 text-stone-800 animate-spin" />
              ) : (
                <Heart className="w-5 h-5 text-red-600 fill-current" />
              )}
            </button>
          </div>
        </div>

        {item.originalPrice && (
          <div className="absolute bottom-4 left-4">
            <span className="px-2 py-1 bg-red-600 text-white text-xs font-medium rounded">
              SALE
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-serif text-lg text-stone-800 mb-2 truncate">
          {item.name}
        </h3>
        <p className="text-stone-600 text-sm mb-3">{item.artist}</p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xl font-medium text-stone-800">
              ${item.price.toLocaleString()}
            </span>
            {item.originalPrice && (
              <span className="text-sm text-stone-500 line-through ml-2">
                ${item.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => handleAddToCart(item)}
            disabled={loadingItems.has(item.id)}
            className="flex-1 px-4 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors text-sm rounded disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loadingItems.has(item.id) ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Adding...</span>
              </>
            ) : (
              <span>Add to Cart</span>
            )}
          </button>
          <button
            onClick={() => handleRemoveItem(item.id)}
            disabled={loadingItems.has(item.id)}
            className="px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors text-sm rounded disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loadingItems.has(item.id) ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );

  // Loading state
  if (isLoading) {
    return (
      <main className="min-h-screen bg-stone-50">
        <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/10 to-stone-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center">
              <div className="h-px bg-amber-600 w-20 mx-auto mb-8"></div>
              <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
                My Wishlist
              </h1>
              <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
                Curated artworks you've saved for future consideration
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-7xl py-20">
          <div className="flex items-center justify-center py-24">
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-stone-600 animate-spin mx-auto mb-6" />
              <h3 className="font-serif text-2xl text-stone-800 mb-4">
                Loading Your Wishlist
              </h3>
              <p className="text-stone-600">
                Please wait while we fetch your saved artworks...
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Empty state (after loading)
  if (!isLoading && sortedItems.length === 0) {
    return (
      <main className="min-h-screen bg-stone-50">
        <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/10 to-stone-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center">
              <div className="h-px bg-amber-600 w-20 mx-auto mb-8"></div>
              <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
                My Wishlist
              </h1>
              <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
                Curated artworks you've saved for future consideration
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-7xl py-20">
          <div className="text-center py-24">
            <div className="w-24 h-24 mx-auto mb-8 bg-stone-200 rounded-full flex items-center justify-center">
              <Heart className="w-12 h-12 text-stone-400" />
            </div>
            <h3 className="font-serif text-3xl text-stone-800 mb-4">
              Your wishlist is empty
            </h3>
            <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
              Save artworks you love to build your perfect collection.
            </p>
            <Link to="/shop">
              <button className="inline-flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded">
                <span>Discover Art</span>
              </button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="min-h-screen bg-stone-50">
        <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/10 to-stone-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center">
              <div className="h-px bg-amber-600 w-20 mx-auto mb-8"></div>
              <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
                My Wishlist
              </h1>
              <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
                Curated artworks you've saved for future consideration
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-7xl py-20">
          <div className="text-center py-24">
            <div className="w-24 h-24 mx-auto mb-8 bg-red-100 rounded-full flex items-center justify-center">
              <X className="w-12 h-12 text-red-600" />
            </div>
            <h3 className="font-serif text-3xl text-stone-800 mb-4">
              Unable to Load Wishlist
            </h3>
            <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded"
            >
              <span>Try Again</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/10 to-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
              My Wishlist
            </h1>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Curated artworks you've saved for future consideration
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-20">
        {/* Header Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="font-serif text-2xl text-stone-800 mb-2">
              Saved Artworks
            </h2>
            <p className="text-stone-600 font-light">
              {sortedItems.length} {sortedItems.length === 1 ? "item" : "items"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {selectedItems.size > 0 && (
              <div className="flex items-center gap-3 px-4 py-2 bg-amber-50 border border-amber-200 rounded">
                <span className="text-sm text-amber-800">
                  {selectedItems.size} selected
                </span>
                <button
                  onClick={addSelectedToCart}
                  disabled={loadingItems.size > 0}
                  className="text-sm text-amber-700 hover:text-amber-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingItems.size > 0 ? "Adding..." : "Add to Cart"}
                </button>
                <button
                  onClick={() => {
                    selectedItems.forEach((id) => handleRemoveItem(id));
                    setSelectedItems(new Set());
                  }}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  Remove
                </button>
              </div>
            )}

            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center space-x-2 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </motion.div>

        {/* Sort Only */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white border border-stone-200 p-6 mb-8 rounded-lg shadow-sm"
        >
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-stone-600">
              <ArrowUpDown className="w-5 h-5" />
              <span className="font-medium text-sm">Sort by:</span>
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-stone-300 hover:border-stone-400 focus:border-stone-800 focus:ring-2 focus:ring-stone-800/20 focus:outline-none px-4 py-2.5 pr-10 rounded-lg text-stone-700 font-medium text-sm min-w-[200px] cursor-pointer transition-all duration-200"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-stone-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Wishlist Items - Grid View Only */}
        {sortedItems.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-24 h-24 mx-auto mb-8 bg-stone-200 rounded-full flex items-center justify-center">
              <Heart className="w-12 h-12 text-stone-400" />
            </div>
            <h3 className="font-serif text-3xl text-stone-800 mb-4">
              Your wishlist is empty
            </h3>
            <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
              Save artworks you love to build your perfect collection.
            </p>
            <Link to="/shop">
              <button className="inline-flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded">
                <span>Discover Art</span>
              </button>
            </Link>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {sortedItems.map((item, index) => (
                <GridItem key={item.id} item={item} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Trust Section */}
        {sortedItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-24 pt-16 border-t border-stone-200"
          >
            <div className="text-center mb-12">
              <h3 className="font-serif text-2xl text-stone-800 mb-4">
                Why Save to Wishlist?
              </h3>
              <p className="text-stone-600 max-w-2xl mx-auto">
                Keep track of artworks that inspire you and receive
                notifications about price changes and availability
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: Heart,
                  title: "Save Your Favorites",
                  description:
                    "Build a personal collection of artworks that speak to you",
                },
                {
                  icon: Clock,
                  title: "Price Alerts",
                  description:
                    "Get notified when items go on sale or become available",
                },
                {
                  icon: Share2,
                  title: "Share with Others",
                  description:
                    "Share your curated wishlist with friends and family",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-stone-100 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-stone-600" />
                  </div>
                  <h4 className="font-medium text-stone-800 mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Share Modal */}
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
              className="bg-white max-w-md w-full p-8 rounded-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-xl text-stone-800">
                  Share Your Wishlist
                </h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-2 hover:bg-stone-100 transition-colors rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    platform: "facebook",
                    name: "Facebook",
                    icon: Facebook,
                  },
                  {
                    platform: "instagram",
                    name: "Instagram",
                    icon: Instagram,
                  },
                  {
                    platform: "whatsapp",
                    name: "WhatsApp",
                    icon: () => (
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                      </svg>
                    ),
                  },
                  {
                    platform: "copy",
                    name: "Copy Link",
                    icon: Copy,
                  },
                ].map(({ platform, name, icon: Icon }) => (
                  <button
                    key={platform}
                    onClick={() => shareWishlist(platform)}
                    className="flex items-center space-x-3 p-4 border border-stone-200 hover:bg-stone-50 transition-colors rounded"
                  >
                    <Icon className="w-5 h-5 text-stone-600" />
                    <span className="font-medium text-stone-700">{name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Wishlist;
