import { API_BASE_URL } from "../config/api";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useRealTimeData } from "../context/realTimeDataContext"; // adjust path if needed
import { useAuth } from "../context/authContext"; // ⬅️ update the path as per your project

import {
  Filter,
  Search,
  Heart,
  Eye,
  ShoppingBag,
  ChevronDown,
  X,
  Loader2,
  HeartOff,
} from "lucide-react";

// Import your Waves component (adjust the path according to your file structure)
import Waves from "../components/animations/wave_bgeffect"; // or wherever your Waves component is located

// Import the common cart service and hook
import { useCart } from "../components/common/Addtocart"; // Adjust path as needed

import { useWishlist } from "/src/components/common/Addtowishlist.jsx";
import FilterComponent from "../components/common/FilterComponent";

// Import the notification context
import { useNotifications } from "../components/common/NotificationContext"; // Adjust path as needed

const Shop = () => {
  const { user } = useAuth(); // ✅ get logged-in user
  const { showWarning } = useNotifications();

  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState(new Set());
  const [loadingItems, setLoadingItems] = useState(new Set());
  const [itemsToShow, setItemsToShow] = useState(8);

  // New state variables for fetched artworks, loading and error
  const [artworks, setArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const { setWishlistCount, wishlistCount } = useRealTimeData();
  const { getWishlist } = useWishlist();

  // Fetch wishlist on mount to initialize favorites
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const wishlist = await getWishlist();
        if (wishlist && wishlist.items) {
          const favSet = new Set(
            wishlist.items
              .filter((item) => item && item.product)
              .map((item) => item.product._id || item.product)
          );
          setFavorites(favSet);
        }
      } catch (error) {
        console.error("Failed to fetch wishlist on shop page:", error);
      }
    };
    fetchWishlist();
  }, []);

  // Pagination state
  const [offset, setOffset] = useState(0);
  const limit = 8;

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Update state directly from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category") || "all";
    const subcategory = params.get("subcategory") || "all";

    setSelectedFilter(category);
    setSelectedSubcategory(subcategory);
  }, [location.search]);

  // Use the common cart hook
  const {
    addToCart: addSingleToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();

  const { addToWishlist, removeFromWishlist, wishlistItems } = useWishlist();

  // Use the notification context
  const {
    showCartNotification,
    showWishlistAddNotification,
    showWishlistRemoveNotification,
    showError,
  } = useNotifications();

  const sortOptions = [
    { id: "featured", name: "Featured" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "newest", name: "Newest First" },
    { id: "name", name: "Alphabetical" },
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get("category") || "all";
    const subcategoryParam = params.get("subcategory") || "all";
    const searchParam = decodeURIComponent(params.get("search") || "");
    const sortParam = params.get("sort") || "featured";

    setSelectedFilter(categoryParam);
    setSelectedSubcategory(subcategoryParam);
    setSearchQuery(searchParam);
    setSortBy(sortParam);
  }, [location.search]); // react to URL param changes

  // Initialize favorites from wishlistItems when component mounts or wishlistItems changes
  useEffect(() => {
    if (wishlistItems && Array.isArray(wishlistItems)) {
      const wishlistIds = new Set(
        wishlistItems.map((item) => item.productId || item._id)
      );
      setFavorites(wishlistIds);
    }
  }, [wishlistItems]);

  // Additional effect to ensure wishlist state is loaded on component mount
  useEffect(() => {
    const checkLocalStorageWishlist = () => {
      try {
        const localWishlist =
          localStorage.getItem("wishlist") ||
          localStorage.getItem("wishlistItems");
        if (localWishlist) {
          const parsedWishlist = JSON.parse(localWishlist);
          if (Array.isArray(parsedWishlist)) {
            const wishlistIds = new Set(
              parsedWishlist.map(
                (item) => item.productId || item._id || item.id
              )
            );
            setFavorites((prev) => {
              if (prev.size === 0) {
                return wishlistIds;
              }
              return prev;
            });
          }
        }
      } catch (error) {
        console.log("Could not load wishlist from localStorage:", error);
      }
    };

    if (!wishlistItems || wishlistItems.length === 0) {
      checkLocalStorageWishlist();
    }
  }, []);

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

      showCartNotification("Item successfully added to your cart!", {
        name: product.name,
        artist: product.artist,
        image: product.images[0],
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      showError(
        error.message || "Failed to add item to cart. Please try again.",
        { title: "Cart Error" }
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
    const subcategoryParamRaw = urlParams.get("subcategory");
    const searchParam = urlParams.get("search");
    const sortParam = urlParams.get("sort");

    if (categoryParam && categoryParam !== selectedFilter) {
      setSelectedFilter(categoryParam);
    } else if (!categoryParam) {
      setSelectedFilter("all");
    }

    if (subcategoryParamRaw && subcategoryParamRaw !== selectedSubcategory) {
      setSelectedSubcategory(subcategoryParamRaw);
    } else if (!subcategoryParamRaw) {
      setSelectedSubcategory("all");
    }

    if (searchParam) {
      setSearchQuery(decodeURIComponent(searchParam));
    } else {
      setSearchQuery("");
    }

    if (sortParam && sortParam !== sortBy) {
      setSortBy(sortParam);
    }

    if (
      (categoryParam && categoryParam !== "all") ||
      (subcategoryParamRaw && subcategoryParamRaw !== "all")
    ) {
      setShowFilters(true);
    }
  }, [location.search]);

  // Update URL when filters change
  const updateURL = (
    newFilter = selectedFilter,
    newSubcategory = selectedSubcategory,
    newSearch = searchQuery,
    newSort = sortBy
  ) => {
    const params = new URLSearchParams();

    if (newFilter && newFilter !== "all") {
      params.set("category", newFilter);
    }

    if (newSubcategory && newSubcategory !== "all") {
      params.set("subcategory", newSubcategory);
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
    navigate(newURL);
  };

  // Enhanced filtering logic
  const normalizeStr = (str) => str?.toLowerCase().replace(/\s+/g, "-") || "";
  const query = (searchQuery || "").toLowerCase();

  const filteredArtworks = artworks.filter((artwork) => {
    const matchesFilter =
      selectedFilter === "all" ||
      normalizeStr(artwork?.category?.slug || artwork?.category?.main) ===
        normalizeStr(selectedFilter);

    const matchesSubcategory =
      selectedSubcategory === "all" ||
      normalizeStr(artwork?.category?.sub) ===
        normalizeStr(selectedSubcategory);

    const matchesSearch =
      !query ||
      (artwork?.name || artwork?.title || "").toLowerCase().includes(query) ||
      (artwork?.artist || "").toLowerCase().includes(query) ||
      (artwork?.medium || "").toLowerCase().includes(query) ||
      (artwork?.description || "").toLowerCase().includes(query) ||
      (artwork?.category?.sub || "").toLowerCase().includes(query) ||
      (artwork?.category?.main || "").toLowerCase().includes(query) ||
      (artwork?.tags || []).some((tag) =>
        (tag || "").toLowerCase().includes(query)
      );

    return matchesFilter && matchesSubcategory && matchesSearch;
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
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.id - b.id;
    }
  });

  const normalize = (str) => str?.toLowerCase().replace(/\s+/g, "-") || "";

  const handleFilterChange = (filterId) => {
    const normalizedFilter = normalize(filterId);
    setSelectedFilter(normalizedFilter); // immediate UI feedback
    setTimeout(() => {
      updateURL(normalizedFilter, "all", searchQuery, sortBy);
    }, 10); // small delay to avoid override
  };

  const handleSubcategoryChange = (subcategory) => {
    const normalizedSubcategory = normalize(subcategory);
    setSelectedSubcategory(normalizedSubcategory);
    updateURL(selectedFilter, normalizedSubcategory, searchQuery, sortBy);
  };

  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearchQuery(newSearch);

    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      updateURL(selectedFilter, selectedSubcategory, newSearch, sortBy);
    }, 500);
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSortBy(newSort);
    updateURL(selectedFilter, selectedSubcategory, searchQuery, newSort);
  };

  const clearAllFilters = () => {
    setSelectedFilter("all");
    setSearchQuery("");
    setSortBy("featured");
    navigate(location.pathname, { replace: true });
  };

  const toggleFavorite = async (product) => {
    const isCurrentlyFavorited = favorites.has(product._id);

    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (isCurrentlyFavorited) {
        newFavorites.delete(product._id);
      } else {
        newFavorites.add(product._id);
      }
      return newFavorites;
    });

    try {
      if (isCurrentlyFavorited) {
        await removeFromWishlist(product._id);
        showWishlistRemoveNotification("Removed from your wishlist", {
          name: product.name,
          artist: product.artist,
          image: product.images[0],
        });
      } else {
        await addToWishlist(product._id, {
          title: product.name,
          artist: product.artist,
          price: product.price,
          image: product.images[0],
          category: product.category.main,
        });
        showWishlistAddNotification("Added to your wishlist for later!", {
          name: product.name,
          artist: product.artist,
          image: product.images[0],
        });
      }
    } catch (err) {
      console.error("Wishlist error:", err);
      showError(err.message || "Wishlist update failed", {
        title: "Wishlist Error",
      });

      setFavorites((prev) => {
        const newFavorites = new Set(prev);
        if (isCurrentlyFavorited) {
          newFavorites.add(product._id);
        } else {
          newFavorites.delete(product._id);
        }
        return newFavorites;
      });
    }
  };

  const handleLoadMore = () => {
    setItemsToShow((prev) => prev + 8);
  };

  useEffect(() => {
    const fetchArtworks = async () => {
      setIsLoading(true);
      setFetchError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/products`
        );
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

  const hasActiveFilters =
    selectedFilter !== "all" || searchQuery.trim() || sortBy !== "featured";

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section with Waves Background */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200 overflow-hidden">
        <Waves
          lineColor="rgba(120, 53, 15, 0.1)"
          backgroundColor="transparent"
          waveSpeedX={0.008}
          waveSpeedY={0.003}
          waveAmpX={20}
          waveAmpY={12}
          xGap={15}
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
                    Category: {selectedFilter}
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
                  <FilterComponent
                    selectedFilter={selectedFilter}
                    onFilterChange={handleFilterChange}
                    selectedSubcategory={selectedSubcategory}
                    onSubcategoryChange={handleSubcategoryChange}
                  />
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
                  {selectedFilter !== "all" && ` in ${selectedFilter}`}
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
                      <div className="absolute top-2 left-0 bg-amber-600 text-white px-2 py-1 text-xs tracking-wider">
                        FEATURED
                      </div>
                    )}

                    {artwork.discount && artwork.discount > 0 && (
                      <div className="absolute top-2 right-0 rounded-tl-sm rounded-bl-sm bg-red-600 text-white px-2 py-1 text-xs tracking-wider">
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
                            if (!user?.email) {
                              showWarning("Please log in to favorite items");
                              navigate("/login");
                              return;
                            }
                            toggleFavorite(artwork);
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
                            if (!user?.email) {
                              showWarning("Please log in to view details");
                              navigate("/login");
                              return;
                            }
                            // TODO: Add view logic here if needed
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
                            if (!user?.email) {
                              showWarning("Please log in to add items to cart");
                              navigate("/login"); // 🔁 Redirect if user not logged in
                              return;
                            }
                            handleAddToCart(artwork); // ✅ Only call if logged in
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
                    <div>
                      <h3 className="font-serif text-lg text-stone-800 mb-1 group-hover:text-amber-700 transition-colors line-clamp-1 leading-tight font-medium">
                        {artwork.name || artwork.title}
                      </h3>
                    </div>

                    <div>
                      <p className="text-stone-600 text-sm mb-1 line-clamp-1 font-light">
                        by {artwork.artist}
                      </p>
                    </div>

                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 text-xs bg-amber-100 text-amber-800 rounded-full font-medium">
                        {artwork.category?.main}
                      </span>
                    </div>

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
