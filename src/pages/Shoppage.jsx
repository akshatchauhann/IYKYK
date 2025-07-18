import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useRealTimeData } from "../context/realTimeDataContext"; // adjust path if needed

import {
  Filter,
  Search,
  Heart,
  Eye,
  ShoppingBag,
  ChevronDown,
  X,
  Loader2,
} from "lucide-react";

// Import your Waves component (adjust the path according to your file structure)
import Waves from "../components/animations/wave_bgeffect"; // or wherever your Waves component is located

// Import the common cart service and hook
import { useCart } from "../components/common/Addtocart"; // Adjust path as needed

const API_BASE_URL = 'http://localhost:5005';

const wishlistService = {
  addToWishlist: async (productId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }),
        credentials: 'include',
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      throw error;
    }
  },
  removeFromWishlist: async (productId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist/remove/${productId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      throw error;
    }
  },
  getWishlist: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/wishlist`, {
        credentials: 'include',
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching wishlist:', error);
      throw error;
    }
  }
};

const Shop = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState(new Set());
  const [loadingItems, setLoadingItems] = useState(new Set());
  const [notifications, setNotifications] = useState([]);
  const [itemsToShow, setItemsToShow] = useState(8); // Changed from 6 to 8 for 4-column layout

  // New state variables for fetched artworks, loading and error
  const [artworks, setArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const { setWishlistCount, wishlistCount } = useRealTimeData();


  // Fetch wishlist on mount to initialize favorites
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const wishlist = await wishlistService.getWishlist();
        if (wishlist && wishlist.items) {
          const favSet = new Set(
            wishlist.items
              .filter(item => item && item.product)
              .map(item => item.product._id || item.product)
          );
          setFavorites(favSet);
        }
      } catch (error) {
        console.error('Failed to fetch wishlist on shop page:', error);
      }
    };
    fetchWishlist();
  }, []);

  // Pagination state
  const [offset, setOffset] = useState(0);
  const limit = 8; // Changed from 6 to 8

  const location = useLocation();
  const navigate = useNavigate();

  // Use the common cart hook
  const {
    addToCart: addSingleToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();

  const filters = [
    { id: "all", name: "All Collections", count: 48 },
    { id: "paintings", name: "Paintings", count: 18 },
    { id: "maps", name: "Antique Maps", count: 12 },
    { id: "posters", name: "Vintage Posters", count: 15 },
    { id: "sculptures", name: "Sculptures", count: 8 },
    { id: "prints", name: "Fine Prints", count: 10 },
  ];

  const sortOptions = [
    { id: "featured", name: "Featured" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "newest", name: "Newest First" },
    { id: "name", name: "Alphabetical" },
  ];

  // Notification system
  const showNotification = (message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  // Add to cart handler using common cart service
  const handleAddToCart = async (product) => {
    setLoadingItems((prev) => new Set(prev).add(product._id));

    try {
      await addSingleToCart(product._id, 1, {
        name: product.name,
        artist: product.artist,
        price: product.price,
        image: product.images[0],
      });

      showNotification(
        `${product.name} added to cart successfully!`,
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
        newSet.delete(product._id);
        return newSet;
      });
    }
  };

  // Parse URL parameters on component mount and when location changes
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const categoryParam = urlParams.get("category");
    const searchParam = urlParams.get("search");
    const sortParam = urlParams.get("sort");

    if (
      categoryParam &&
      filters.some((filter) => filter.id === categoryParam)
    ) {
      setSelectedFilter(categoryParam);
    } else if (!categoryParam) {
      setSelectedFilter("all");
    }

    if (searchParam) {
      setSearchQuery(decodeURIComponent(searchParam));
    } else {
      setSearchQuery("");
    }

    if (sortParam && sortOptions.some((option) => option.id === sortParam)) {
      setSortBy(sortParam);
    }

    // Auto-open filters if there are active filters
    if (categoryParam && categoryParam !== "all") {
      setShowFilters(true);
    }
  }, [location.search]);

  // Update URL when filters change
  const updateURL = (
    newFilter = selectedFilter,
    newSearch = searchQuery,
    newSort = sortBy
  ) => {
    const params = new URLSearchParams();

    if (newFilter && newFilter !== "all") {
      params.set("category", newFilter);
    }

    if (newSearch && newSearch.trim()) {
      params.set("search", encodeURIComponent(newSearch.trim()));
    }

    if (newSort && newSort !== "featured") {
      params.set("sort", newSort);
    }

    const newURL = params.toString()
      ? `${location.pathname}?${params.toString()}`
      : location.pathname;
    navigate(newURL, { replace: true });
  };

  // Enhanced filtering logic
  const filteredArtworks = artworks.filter((artwork) => {
    const matchesFilter =
      selectedFilter === "all" || artwork.category === selectedFilter;

    const matchesSearch =
      !searchQuery ||
      artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.medium.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artwork.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (artwork.tags &&
        artwork.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        ));

    return matchesFilter && matchesSearch;
  });

  // Sort filtered artworks
  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "newest":
        return parseInt(b.year) - parseInt(a.year);
      case "name":
        return a.title.localeCompare(b.title);
      case "featured":
      default:
        // Featured items first, then by ID
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.id - b.id;
    }
  });

  const handleFilterChange = (filterId) => {
    setSelectedFilter(filterId);
    updateURL(filterId, searchQuery, sortBy);
  };

  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearchQuery(newSearch);

    // Debounce URL update for search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      updateURL(selectedFilter, newSearch, sortBy);
    }, 500);
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSortBy(newSort);
    updateURL(selectedFilter, searchQuery, newSort);
  };

  const clearAllFilters = () => {
    setSelectedFilter("all");
    setSearchQuery("");
    setSortBy("featured");
    navigate(location.pathname, { replace: true });
  };

const toggleFavorite = async (id) => {
  if (loadingItems.has(id)) {
    // Prevent toggle if API call is in progress for this item
    return;
  }

  setLoadingItems((prev) => new Set(prev).add(id));

  if (favorites.has(id)) {
    // Optimistically update UI
    const newFavorites = new Set([...favorites].filter((favId) => favId !== id));
    setFavorites(newFavorites);
    setWishlistCount((prev) => Math.max(prev - 1, 0));
    showNotification('Removed from wishlist', 'success');

    try {
      await wishlistService.removeFromWishlist(id);
    } catch (error) {
      // Revert state on failure
      setFavorites(favorites);
      setWishlistCount((prev) => prev + 1);
      showNotification(error.message || 'Failed to remove from wishlist', 'error');
    } finally {
      setLoadingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  } else {
    if (favorites.has(id)) {
      // Already in favorites, avoid duplicate add
      setLoadingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
      return;
    }

    // Optimistically update UI
    const newFavorites = new Set([...favorites, id]);
    setFavorites(newFavorites);
    setWishlistCount((prev) => prev + 1);
    showNotification('Added to wishlist', 'success');

    try {
      await wishlistService.addToWishlist(id);
    } catch (error) {
      // Revert state on failure
      setFavorites(favorites);
      setWishlistCount((prev) => Math.max(prev - 1, 0));
      showNotification(error.message || 'Failed to add to wishlist', 'error');
    } finally {
      setLoadingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  }
};


  const handleLoadMore = () => {
    setItemsToShow((prev) => prev + 8); // Changed from 6 to 8
  };

  useEffect(() => {
    const fetchArtworks = async () => {
      setIsLoading(true);
      setFetchError(null);

      try {
        const response = await fetch("http://localhost:5005/products");
        if (!response.ok) {
          throw new Error("Failed to fetch artworks");
        }
        const data = await response.json();
        setArtworks(data);
      } catch (err) {
        console.error("Error fetching artworks:", err);
        setFetchError("Could not load artworks. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  // Check if any filters are active
  const hasActiveFilters =
    selectedFilter !== "all" || searchQuery.trim() || sortBy !== "featured";

  return (
    <main className="min-h-screen bg-stone-50">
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

      {/* Hero Section with Waves Background */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200 overflow-hidden">
        {/* Waves Background */}
        <Waves
          lineColor="rgba(120, 53, 15, 0.1)" // Subtle amber color to match theme
          backgroundColor="transparent"
          waveSpeedX={0.008} // Slower for more elegant movement
          waveSpeedY={0.003}
          waveAmpX={20} // Reduced amplitude for subtlety
          waveAmpY={12}
          xGap={15} // Slightly wider gaps
          yGap={40}
          friction={0.95}
          tension={0.003}
          maxCursorMove={80}
          className="absolute inset-0 z-0"
        />

        {/* Content overlay */}
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />

            <h1 className="font-serif text-5xl md:text-7xl font-light mb-6 text-stone-800 tracking-wide">
              The Shop
            </h1>

            <p className="text-xl text-stone-600 font-light leading-relaxed mb-8">
              Curated masterpieces from across centuries and continents
            </p>

            {/* Active filters indicator */}
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center justify-center gap-2 mt-4"
              >
                {selectedFilter !== "all" && (
                  <span className="inline-flex items-center px-3 py-1 bg-amber-100/80 backdrop-blur-sm text-amber-800 text-sm rounded-full">
                    Category:{" "}
                    {filters.find((f) => f.id === selectedFilter)?.name}
                    <button
                      onClick={() => handleFilterChange("all")}
                      className="ml-2 hover:text-amber-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {searchQuery.trim() && (
                  <span className="inline-flex items-center px-3 py-1 bg-amber-100/80 backdrop-blur-sm text-amber-800 text-sm rounded-full">
                    Search: "{searchQuery}"
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        updateURL(selectedFilter, "", sortBy);
                      }}
                      className="ml-2 hover:text-amber-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="text-amber-600 hover:text-amber-700 text-sm underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search artworks, artists, styles..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-stone-50 text-stone-800"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    updateURL(selectedFilter, "", sortBy);
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-4 py-2 border transition-colors ${
                  selectedFilter !== "all"
                    ? "border-amber-600 bg-amber-50 text-amber-700"
                    : "border-stone-200 hover:border-stone-300"
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
                {selectedFilter !== "all" && (
                  <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                )}
                <ChevronDown
                  className={`w-4 h-4 transform transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              <select
                value={sortBy}
                onChange={handleSortChange}
                className="px-4 py-2 border border-stone-200 focus:border-amber-600 focus:outline-none bg-white"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Pills */}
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
                  {filters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => handleFilterChange(filter.id)}
                      className={`px-4 py-2 text-sm transition-all duration-300 ${
                        selectedFilter === filter.id
                          ? "bg-stone-800 text-white"
                          : "bg-white border border-stone-200 hover:border-stone-300 text-stone-700"
                      }`}
                    >
                      {filter.name} (
                      {filter.id === "all"
                        ? artworks.length
                        : artworks.filter((a) => a.category === filter.id)
                            .length}
                      )
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center justify-between"
          >
            <p className="text-stone-600">
              Showing {sortedArtworks.length} of {artworks.length} artworks
              {(selectedFilter !== "all" || searchQuery) && (
                <span className="text-amber-600 ml-1">
                  {selectedFilter !== "all" &&
                    ` in ${filters.find((f) => f.id === selectedFilter)?.name}`}
                  {searchQuery && ` matching "${searchQuery}"`}
                </span>
              )}
            </p>
          </motion.div>

          {sortedArtworks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="mb-4">
                <Search className="w-16 h-16 text-stone-300 mx-auto mb-4" />
                <h3 className="text-xl font-serif text-stone-800 mb-2">
                  No artworks found
                </h3>
                <p className="text-stone-600 mb-6">
                  Try adjusting your search terms or filters to find what you're
                  looking for.
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-2 bg-amber-600 text-white hover:bg-amber-700 transition-colors"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              {sortedArtworks.slice(0, itemsToShow).map((artwork, index) => (
                <motion.div
                  key={artwork._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() =>
                    navigate(`/product/${artwork._id}`, {
                      state: { artwork },
                    })
                  }
                  className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative w-full h-48 overflow-hidden bg-stone-100">
                    <img
                      src={artwork.images[0]}
                      alt={artwork.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-700"
                    />

                    {artwork.featured && (
                      <div className="absolute top-2 left-2 bg-amber-600 text-white px-2 py-1 text-xs tracking-wider">
                        FEATURED
                      </div>
                    )}

                    {artwork.discount && artwork.discount > 0 && (
                      <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs tracking-wider">
                        {artwork.discount}% OFF
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-500" />

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(artwork._id);
                          }}
                          className="p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
                        >
                          <Heart
                            className={`w-3 h-3 ${
                              favorites.has(artwork._id)
                                ? "text-red-500 fill-current"
                                : "text-stone-600"
                            }`}
                          />
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
                        >
                          <Eye className="w-3 h-3 text-stone-600" />
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(artwork);
                          }}
                          disabled={loadingItems.has(artwork._id)}
                          className="p-2 bg-stone-800 rounded-full shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loadingItems.has(artwork._id) ? (
                            <Loader2 className="w-3 h-3 text-white animate-spin" />
                          ) : (
                            <ShoppingBag className="w-3 h-3 text-white" />
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 space-y-2">
                    {/* Product Name - Reduced size */}
                    <div>
                      <h3 className="font-serif text-lg text-stone-800 mb-1 group-hover:text-amber-700 transition-colors line-clamp-1 leading-tight font-medium">
                        {artwork.name || artwork.title}
                      </h3>
                    </div>

                    {/* Artist Name - Reduced size */}
                    <div>
                      <p className="text-stone-600 text-sm mb-1 line-clamp-1 font-light">
                        by {artwork.artist}
                      </p>
                    </div>

                    {/* Category Badge */}
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 text-xs bg-amber-100 text-amber-800 rounded-full font-medium">
                        {artwork.category}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-2">
                      {artwork.discount && artwork.discount > 0 ? (
                        <div className="flex items-center space-x-2">
                          <span className="text-base font-semibold text-stone-800">
                            $
                            {(artwork.price * (1 - artwork.discount / 100))
                              .toFixed(0)
                              .toLocaleString()}
                          </span>
                          <span className="text-sm text-stone-500 line-through">
                            ${artwork.price.toLocaleString()}
                          </span>
                          <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                            -{artwork.discount}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-base font-semibold text-stone-800">
                          ${artwork.price.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Description - Reduced lines */}
                    <div className="mb-2">
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {artwork.description ||
                          artwork.medium ||
                          "Beautiful artwork perfect for any collection."}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Load More */}
          {sortedArtworks.length > itemsToShow && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center mt-16"
            >
              <button
                onClick={handleLoadMore}
                disabled={isLoading}
                className="group px-8 py-4 border border-stone-300 text-stone-700 hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="font-light tracking-wider">Loading...</span>
                ) : (
                  <span className="font-light tracking-wider">
                    Load More Artworks
                  </span>
                )}
              </button>
            </motion.div>
          )}
        </div>
      </section>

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

        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
        }

        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .line-clamp-3 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }
      `}</style>
    </main>
  );
};

export default Shop;
