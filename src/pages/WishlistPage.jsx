import React, { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Eye,
  Share2,
  Trash2,
  Star,
  Grid,
  List,
  Filter,
  ArrowUpDown,
  X,
  Clock,
  Loader2,
} from "lucide-react";

// Import the common cart service and hook
import { useCart } from "../components/common/Addtocart"; // Adjust path as needed

// API Configuration
const API_BASE_URL = "http://localhost:5005";

// Helper function to handle API responses
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`
    );
  }
  return await response.json();
};

// Wishlist Service (separate from cart)
const wishlistService = {
  // Remove item from wishlist
  removeFromWishlist: async (productId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/wishlist/remove/${productId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      return await handleApiResponse(response);
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      throw error;
    }
  },

  // Get wishlist items
  getWishlist: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist`, {
        method: "GET",
        credentials: "include",
      });

      return await handleApiResponse(response);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
      throw error;
    }
  },

  // Remove multiple items from wishlist
  removeMultipleFromWishlist: async (productIds) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/remove-multiple`, {
        method: "DELETE",
        credentials: "include",
        body: JSON.stringify({ productIds }),
      });

      return await handleApiResponse(response);
    } catch (error) {
      console.error("Error removing multiple items from wishlist:", error);
      throw error;
    }
  },
};

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showShareModal, setShowShareModal] = useState(false);
  const [loadingItems, setLoadingItems] = useState(new Set());
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Use the common cart hook instead of custom implementation
  const {
    addToCart: addSingleToCart,
    bulkAddToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();

  // Fetch wishlist data on component mount
  useEffect(() => {
    const fetchWishlistData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await wishlistService.getWishlist();

        if (response.success && response.data) {
          // Transform the data to match the expected format
          const transformedData = response.data.map((item) => ({
            id: item.id || item.productId,
            title: item.title || item.name,
            artist: item.artist || item.artistName,
            price: item.price || 0,
            originalPrice: item.originalPrice,
            image: item.image || item.imageUrl,
            category: item.category.main || "Uncategorized",
            medium: item.medium || "Mixed Media",
            dimensions: item.dimensions || "Various",
            year: item.year || new Date().getFullYear(),
            rating: item.rating || 4.5,
            reviews: item.reviews || 0,
            availability: item.availability || "In Stock",
            addedDate:
              item.addedDate || item.createdAt || new Date().toISOString(),
            description:
              item.description || "Beautiful artwork for your collection.",
          }));

          setWishlistItems(transformedData);
        } else {
          setWishlistItems([]);
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error);
        setError(error.message);
        setWishlistItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlistData();
  }, []);

  const categories = useMemo(
    () => [
      { id: "all", name: "All Items", count: wishlistItems.length },
      {
        id: "paintings",
        name: "Paintings",
        count: wishlistItems.filter((item) => item.category === "Paintings")
          .length,
      },
      {
        id: "antique-maps",
        name: "Antique Maps",
        count: wishlistItems.filter((item) => item.category === "Antique Maps")
          .length,
      },
      {
        id: "vintage-posters",
        name: "Vintage Posters",
        count: wishlistItems.filter(
          (item) => item.category === "Vintage Posters"
        ).length,
      },
      {
        id: "sculptures",
        name: "Sculptures",
        count: wishlistItems.filter((item) => item.category === "Sculptures")
          .length,
      },
      {
        id: "fine-prints",
        name: "Fine Prints",
        count: wishlistItems.filter((item) => item.category === "Fine Prints")
          .length,
      },
      {
        id: "uncategorized",
        name: "Other",
        count: wishlistItems.filter(
          (item) =>
            ![
              "Paintings",
              "Antique Maps",
              "Vintage Posters",
              "Sculptures",
              "Fine Prints",
            ].includes(item.category)
        ).length,
      },
    ],
    [wishlistItems.length]
  );

  const sortOptions = [
    { id: "newest", name: "Recently Added" },
    { id: "oldest", name: "Oldest First" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "artist", name: "Artist A-Z" },
    { id: "title", name: "Title A-Z" },
  ];

  const sortedItems = useMemo(() => {
    const filtered = wishlistItems.filter((item) => {
      if (filterCategory === "all") return true;
      if (filterCategory === "uncategorized") {
        return ![
          "Paintings",
          "Antique Maps",
          "Vintage Posters",
          "Sculptures",
          "Fine Prints",
        ].includes(item.category);
      }
      return (
        item.category.toLowerCase().replace(/\s+/g, "-") === filterCategory
      );
    });

    return [...filtered].sort((a, b) => {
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
  }, [wishlistItems, filterCategory, sortBy]);

  // Notification system
  const showNotification = useCallback((message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  }, []);

  // Add single item to cart using the common cart service
  const handleAddToCart = useCallback(
    async (item) => {
      setLoadingItems((prev) => new Set(prev).add(item.id));

      try {
        await addSingleToCart(item.id, 1, {
          title: item.title,
          artist: item.artist,
          price: item.price,
          image: item.image,
        });

        showNotification(
          `${item.title} added to cart successfully!`,
          "success"
        );
      } catch (error) {
        console.error("Error adding to cart:", error);
        showNotification(
          error.message || "Failed to add item to cart. Please try again.",
          "error"
        );
      } finally {
        setLoadingItems((prev) => {
          const newSet = new Set(prev);
          newSet.delete(item.id);
          return newSet;
        });
      }
    },
    [addSingleToCart, showNotification]
  );

  // Remove item from wishlist
  const removeFromWishlist = useCallback(
    async (id) => {
      const item = wishlistItems.find((item) => item.id === id);

      try {
        const response = await wishlistService.removeFromWishlist(id);

        if (response.success) {
          setWishlistItems((prev) => prev.filter((item) => item.id !== id));
          showNotification(
            `${item?.title || "Item"} removed from wishlist`,
            "success"
          );
        } else {
          throw new Error(
            response.message || "Failed to remove item from wishlist"
          );
        }
      } catch (error) {
        console.error("Error removing from wishlist:", error);
        showNotification(
          error.message ||
            "Failed to remove item from wishlist. Please try again.",
          "error"
        );
      }
    },
    [wishlistItems, showNotification]
  );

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

  // Remove selected items with API integration
  const removeSelectedItems = useCallback(async () => {
    const itemsToRemove = Array.from(selectedItems);

    try {
      const response = await wishlistService.removeMultipleFromWishlist(
        itemsToRemove
      );

      if (response.success) {
        setWishlistItems((prev) =>
          prev.filter((item) => !itemsToRemove.includes(item.id))
        );
        setSelectedItems(new Set());
        showNotification(
          `${itemsToRemove.length} items removed from wishlist`,
          "success"
        );
      } else {
        throw new Error(
          response.message || "Failed to remove items from wishlist"
        );
      }
    } catch (error) {
      console.error("Error removing selected items:", error);
      showNotification(
        "Failed to remove selected items. Please try again.",
        "error"
      );
    }
  }, [selectedItems, showNotification]);

  // Add selected items to cart using the common cart service
  const addSelectedToCart = useCallback(async () => {
    const itemsToAdd = wishlistItems.filter((item) =>
      selectedItems.has(item.id)
    );

    if (itemsToAdd.length === 0) return;

    setLoadingItems((prev) => new Set([...prev, ...selectedItems]));

    try {
      const cartItems = itemsToAdd.map((item) => ({
        productId: item.id,
        quantity: 1,
        title: item.title,
        artist: item.artist,
        price: item.price,
        image: item.image,
      }));

      await bulkAddToCart(cartItems);

      setSelectedItems(new Set());
      showNotification(
        `${itemsToAdd.length} items added to cart successfully!`,
        "success"
      );
    } catch (error) {
      console.error("Error adding selected items to cart:", error);
      showNotification(
        error.message ||
          "Failed to add selected items to cart. Please try again.",
        "error"
      );
    } finally {
      setLoadingItems(new Set());
    }
  }, [wishlistItems, selectedItems, bulkAddToCart, showNotification]);

  const shareWishlist = useCallback(
    (platform) => {
      const url = window.location.href;
      const text = "Check out my art wishlist";

      switch (platform) {
        case "facebook":
          window.open(`https://facebook.com/sharer/sharer.php?u=${url}`);
          break;
        case "twitter":
          window.open(
            `https://twitter.com/intent/tweet?text=${text}&url=${url}`
          );
          break;
        case "email":
          window.location.href = `mailto:?subject=${text}&body=${url}`;
          break;
        default:
          navigator.clipboard.writeText(url);
          showNotification("Link copied to clipboard!", "success");
      }
      setShowShareModal(false);
    },
    [showNotification]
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
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white border border-stone-200 hover:border-stone-300 transition-all duration-300 group hover:shadow-lg"
    >
      <div className="relative">
        <img
          src={item.image}
          alt={item.title}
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
              onClick={() => removeFromWishlist(item.id)}
              className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <Heart className="w-5 h-5 text-red-600 fill-current" />
            </button>
          </div>
        </div>

        <div className="absolute top-4 left-4">
          <input
            type="checkbox"
            checked={selectedItems.has(item.id)}
            onChange={() => toggleSelection(item.id)}
            className="w-5 h-5 text-stone-800 border-stone-300 focus:ring-stone-800"
          />
        </div>

        <div className="absolute top-4 right-4">
          <span
            className={`px-2 py-1 text-xs font-medium rounded ${getStatusBadgeClass(
              item.availability
            )}`}
          >
            {item.availability}
          </span>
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
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(item.rating)
                    ? "text-amber-400 fill-current"
                    : "text-stone-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-stone-500">({item.reviews})</span>
        </div>

        <h3 className="font-serif text-lg text-stone-800 mb-2 truncate">
          {item.title}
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

        <div className="text-xs text-stone-500 mb-4">
          <p>
            {item.medium} • {item.dimensions}
          </p>
          <p>Added {new Date(item.addedDate).toLocaleDateString()}</p>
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
            onClick={() => removeFromWishlist(item.id)}
            className="px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors text-sm rounded"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );

  const ListItem = ({ item, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white border border-stone-200 hover:border-stone-300 transition-all duration-300 group hover:shadow-lg rounded"
    >
      <div className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="relative flex-shrink-0 w-full sm:w-48 h-48 bg-stone-100 rounded overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <input
                type="checkbox"
                checked={selectedItems.has(item.id)}
                onChange={() => toggleSelection(item.id)}
                className="w-5 h-5 text-stone-800 border-stone-300 focus:ring-stone-800"
              />
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-xl text-stone-800 truncate">
                  {item.title}
                </h3>
                <p className="text-stone-600">{item.artist}</p>
                <p className="text-sm text-stone-500">
                  {item.medium} • {item.dimensions}
                </p>
              </div>

              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-medium text-stone-800 mb-1">
                  ${item.price.toLocaleString()}
                </div>
                {item.originalPrice && (
                  <div className="text-stone-500 line-through">
                    ${item.originalPrice.toLocaleString()}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(item.rating)
                        ? "text-amber-400 fill-current"
                        : "text-stone-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-stone-500">
                ({item.reviews} reviews)
              </span>
              <span
                className={`px-2 py-1 text-xs font-medium rounded ${getStatusBadgeClass(
                  item.availability
                )}`}
              >
                {item.availability}
              </span>
            </div>

            <p className="text-stone-600 text-sm mb-4 line-clamp-2">
              {item.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="text-xs text-stone-500">
                Added {new Date(item.addedDate).toLocaleDateString()}
              </div>

              <div className="flex space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => handleAddToCart(item)}
                  disabled={loadingItems.has(item.id)}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors text-sm rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingItems.has(item.id) ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Adding...</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
                <button className="p-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded flex items-center justify-center">
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="p-2 border border-stone-300 text-red-600 hover:bg-red-50 transition-colors rounded flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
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
      <style jsx>{`
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
      `}</style>

      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`px-6 py-3 rounded-lg shadow-lg text-white animate-slide-in ${
              notification.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {notification.message}
          </div>
        ))}
      </div>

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
              {filterCategory !== "all" &&
                ` in ${categories.find((c) => c.id === filterCategory)?.name}`}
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
                  onClick={removeSelectedItems}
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

            <div className="flex items-center border border-stone-300 rounded overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${
                  viewMode === "grid"
                    ? "bg-stone-800 text-white"
                    : "text-stone-600 hover:bg-stone-50"
                } transition-colors`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${
                  viewMode === "list"
                    ? "bg-stone-800 text-white"
                    : "text-stone-600 hover:bg-stone-50"
                } transition-colors`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filters and Sort */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white border border-stone-200 p-6 mb-8 rounded"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-stone-300 hover:bg-stone-50 transition-colors rounded"
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>

              <div className="flex items-center space-x-2">
                <ArrowUpDown className="w-4 h-4 text-stone-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-stone-300 px-3 py-2 focus:border-stone-800 focus:outline-none rounded"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-stone-200"
              >
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setFilterCategory(category.id)}
                      className={`px-4 py-2 text-sm transition-colors rounded ${
                        filterCategory === category.id
                          ? "bg-stone-800 text-white"
                          : "border border-stone-300 text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {category.name} ({category.count})
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Wishlist Items */}
        {sortedItems.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-24 h-24 mx-auto mb-8 bg-stone-200 rounded-full flex items-center justify-center">
              <Heart className="w-12 h-12 text-stone-400" />
            </div>
            <h3 className="font-serif text-3xl text-stone-800 mb-4">
              {filterCategory === "all"
                ? "Your wishlist is empty"
                : "No items in this category"}
            </h3>
            <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
              {filterCategory === "all"
                ? "Save artworks you love to build your perfect collection."
                : "No items found in this category. Try browsing other categories."}
            </p>
            <button className="inline-flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded">
              <span>Discover Art</span>
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                : "flex flex-col space-y-6"
            }
          >
            {sortedItems.map((item, index) =>
              viewMode === "grid" ? (
                <GridItem key={item.id} item={item} index={index} />
              ) : (
                <ListItem key={item.id} item={item} index={index} />
              )
            )}
          </div>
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
                    color: "bg-blue-600",
                  },
                  { platform: "twitter", name: "Twitter", color: "bg-sky-500" },
                  { platform: "email", name: "Email", color: "bg-stone-600" },
                  {
                    platform: "copy",
                    name: "Copy Link",
                    color: "bg-amber-600",
                  },
                ].map(({ platform, name, color }) => (
                  <button
                    key={platform}
                    onClick={() => shareWishlist(platform)}
                    className="flex items-center space-x-3 p-4 border border-stone-200 hover:bg-stone-50 transition-colors rounded"
                  >
                    <div className={`w-8 h-8 ${color} rounded-full`}></div>
                    <span className="font-medium">{name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </main>
  );
};

export default Wishlist;
