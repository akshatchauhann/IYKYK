import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Eye,
  Share2,
  Trash2,
  Star,
  Calendar,
  Grid,
  List,
  Filter,
  ArrowUpDown,
  X,
  Plus,
  Check,
  Clock,
  Tag,
  User,
  Palette,
} from "lucide-react";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      title: "Renaissance Garden",
      artist: "Maria Castellano",
      price: 2850,
      originalPrice: 3200,
      image: "/images/art-1.jpg",
      category: "Paintings",
      medium: "Oil on Canvas",
      dimensions: '24" x 32"',
      year: "2023",
      rating: 4.9,
      reviews: 24,
      availability: "In Stock",
      addedDate: "2024-05-20",
      description: "A breathtaking oil painting capturing the essence of Italian Renaissance gardens.",
      tags: ["Renaissance", "Garden", "Oil Painting", "Contemporary"],
    },
    {
      id: 2,
      title: "Venetian Cartography, 1642",
      artist: "Historical Collection",
      price: 4200,
      image: "/images/art-2.jpg",
      category: "Antique Maps",
      medium: "Hand-colored Engraving",
      dimensions: '18" x 24"',
      year: "1642",
      rating: 5.0,
      reviews: 12,
      availability: "In Stock",
      addedDate: "2024-05-18",
      description: "Rare Venetian maritime map showcasing Mediterranean trade routes.",
      tags: ["Antique", "Maps", "Historical", "Venetian"],
    },
    {
      id: 3,
      title: "Art Nouveau Exposition",
      artist: "Jules Chéret",
      price: 1850,
      image: "/images/art-3.jpg",
      category: "Vintage Posters",
      medium: "Lithograph",
      dimensions: '20" x 30"',
      year: "1900",
      rating: 4.8,
      reviews: 18,
      availability: "Limited Edition",
      addedDate: "2024-05-15",
      description: "Original lithographic poster from the 1900 Paris Exposition.",
      tags: ["Art Nouveau", "Poster", "Vintage", "Exhibition"],
    },
    {
      id: 4,
      title: "Marble Serenity",
      artist: "Alessandro Volpe",
      price: 8500,
      image: "/images/art-1.jpg",
      category: "Sculptures",
      medium: "Carrara Marble",
      dimensions: '12" x 8" x 16"',
      year: "2022",
      rating: 4.9,
      reviews: 8,
      availability: "Made to Order",
      addedDate: "2024-05-10",
      description: "Contemporary marble sculpture inspired by classical forms.",
      tags: ["Sculpture", "Marble", "Contemporary", "Classical"],
    },
    {
      id: 5,
      title: "Botanical Studies III",
      artist: "Eleanor Hayes",
      price: 950,
      image: "/images/art-2.jpg",
      category: "Fine Prints",
      medium: "Archival Giclée Print",
      dimensions: '16" x 20"',
      year: "2023",
      rating: 4.7,
      reviews: 32,
      availability: "In Stock",
      addedDate: "2024-05-08",
      description: "Limited edition botanical print from the Heritage Series.",
      tags: ["Botanical", "Print", "Nature", "Limited Edition"],
    },
  ]);

  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showShareModal, setShowShareModal] = useState(false);

  const categories = [
    { id: "all", name: "All Items", count: wishlistItems.length },
    { id: "paintings", name: "Paintings", count: wishlistItems.filter(item => item.category === "Paintings").length },
    { id: "antique-maps", name: "Antique Maps", count: wishlistItems.filter(item => item.category === "Antique Maps").length },
    { id: "vintage-posters", name: "Vintage Posters", count: wishlistItems.filter(item => item.category === "Vintage Posters").length },
    { id: "sculptures", name: "Sculptures", count: wishlistItems.filter(item => item.category === "Sculptures").length },
    { id: "fine-prints", name: "Fine Prints", count: wishlistItems.filter(item => item.category === "Fine Prints").length },
  ];

  const sortOptions = [
    { id: "newest", name: "Recently Added" },
    { id: "oldest", name: "Oldest First" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "artist", name: "Artist A-Z" },
    { id: "title", name: "Title A-Z" },
  ];

  const filteredItems = wishlistItems.filter(item => {
    if (filterCategory === "all") return true;
    return item.category.toLowerCase().replace(/\s+/g, '-') === filterCategory;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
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

  const removeFromWishlist = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  };

  const addToCart = (item) => {
    // Add to cart logic here
    console.log("Added to cart:", item.title);
  };

  const toggleSelection = (id) => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const removeSelectedItems = () => {
    setWishlistItems(prev => prev.filter(item => !selectedItems.has(item.id)));
    setSelectedItems(new Set());
  };

  const addSelectedToCart = () => {
    const itemsToAdd = wishlistItems.filter(item => selectedItems.has(item.id));
    itemsToAdd.forEach(item => addToCart(item));
    setSelectedItems(new Set());
  };

  const shareWishlist = (platform) => {
    const url = window.location.href;
    const text = "Check out my art wishlist";
    
    switch (platform) {
      case 'facebook':
        window.open(`https://facebook.com/sharer/sharer.php?u=${url}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`);
        break;
      case 'email':
        window.location.href = `mailto:?subject=${text}&body=${url}`;
        break;
      default:
        navigator.clipboard.writeText(url);
    }
    setShowShareModal(false);
  };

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
              {sortedItems.length} {sortedItems.length === 1 ? 'item' : 'items'} 
              {filterCategory !== "all" && ` in ${categories.find(c => c.id === filterCategory)?.name}`}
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
                  className="text-sm text-amber-700 hover:text-amber-800 font-medium"
                >
                  Add to Cart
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
              className="flex items-center space-x-2 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>

            <div className="flex items-center border border-stone-300 rounded overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-stone-800 text-white" : "text-stone-600 hover:bg-stone-50"} transition-colors`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-stone-800 text-white" : "text-stone-600 hover:bg-stone-50"} transition-colors`}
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
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white border border-stone-200 p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-stone-300 hover:bg-stone-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>

              <div className="flex items-center space-x-2">
                <ArrowUpDown className="w-4 h-4 text-stone-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-stone-300 px-3 py-2 focus:border-stone-800 focus:outline-none"
                >
                  {sortOptions.map(option => (
                    <option key={option.id} value={option.id}>{option.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Filter Categories */}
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
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setFilterCategory(category.id)}
                      className={`px-4 py-2 text-sm transition-colors ${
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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center py-24"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-stone-200 rounded-full flex items-center justify-center">
              <Heart className="w-12 h-12 text-stone-400" />
            </div>
            <h3 className="font-serif text-3xl text-stone-800 mb-4">
              {filterCategory === "all" ? "Your wishlist is empty" : "No items in this category"}
            </h3>
            <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
              {filterCategory === "all" 
                ? "Save artworks you love to build your perfect collection."
                : "No items found in this category. Try browsing other categories."
              }
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors"
            >
              <span>Discover Art</span>
            </Link>
          </motion.div>
        ) : (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              : "space-y-6"
          }>
            {sortedItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={
                  viewMode === "grid"
                    ? "bg-white border border-stone-200 hover:border-stone-300 transition-colors duration-300 group"
                    : "bg-white border border-stone-200 hover:border-stone-300 transition-colors duration-300 group"
                }
              >
                {viewMode === "grid" ? (
                  <>
                    {/* Grid View */}
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover"
                      />
                      
                      {/* Overlay Actions */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="flex space-x-3">
                          <button
                            onClick={() => addToCart(item)}
                            className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                          >
                            <ShoppingBag className="w-5 h-5 text-stone-800" />
                          </button>
                          <button
                            className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                          >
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

                      {/* Selection Checkbox */}
                      <div className="absolute top-4 left-4">
                        <input
                          type="checkbox"
                          checked={selectedItems.has(item.id)}
                          onChange={() => toggleSelection(item.id)}
                          className="w-5 h-5 text-stone-800 border-stone-300 focus:ring-stone-800"
                        />
                      </div>

                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        <span className={`px-2 py-1 text-xs font-medium ${
                          item.availability === "In Stock" 
                            ? "bg-green-100 text-green-800"
                            : item.availability === "Limited Edition"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-100 text-blue-800"
                        }`}>
                          {item.availability}
                        </span>
                      </div>

                      {/* Sale Badge */}
                      {item.originalPrice && (
                        <div className="absolute bottom-4 left-4">
                          <span className="px-2 py-1 bg-red-600 text-white text-xs font-medium">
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

                      <h3 className="font-serif text-lg text-stone-800 mb-2 line-clamp-1">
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
                        <p>{item.medium} • {item.dimensions}</p>
                        <p>Added {new Date(item.addedDate).toLocaleDateString()}</p>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => addToCart(item)}
                          className="flex-1 px-4 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors text-sm"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors text-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* List View */}
                    <div className="p-6">
                      <div className="flex items-start space-x-6">
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={selectedItems.has(item.id)}
                            onChange={() => toggleSelection(item.id)}
                            className="absolute top-0 left-0 w-5 h-5 text-stone-800 border-stone-300 focus:ring-stone-800"
                          />
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-32 h-32 object-cover ml-8"
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-serif text-xl text-stone-800 mb-2">
                                {item.title}
                              </h3>
                              <p className="text-stone-600 mb-1">{item.artist}</p>
                              <p className="text-sm text-stone-500">{item.medium} • {item.dimensions}</p>
                            </div>
                            
                            <div className="text-right">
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
                            <span className="text-sm text-stone-500">({item.reviews} reviews)</span>
                            <span className={`px-2 py-1 text-xs font-medium ${
                              item.availability === "In Stock" 
                                ? "bg-green-100 text-green-800"
                                : item.availability === "Limited Edition"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-blue-100 text-blue-800"
                            }`}>
                              {item.availability}
                            </span>
                          </div>

                          <p className="text-stone-600 text-sm mb-4 line-clamp-2">
                            {item.description}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="text-xs text-stone-500">
                              Added {new Date(item.addedDate).toLocaleDateString()}
                            </div>
                            
                            <div className="flex space-x-3">
                              <button
                                onClick={() => addToCart(item)}
                                className="flex items-center space-x-2 px-4 py-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors text-sm"
                              >
                                <ShoppingBag className="w-4 h-4" />
                                <span>Add to Cart</span>
                              </button>
                              <button className="p-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => removeFromWishlist(item.id)}
                                className="p-2 border border-stone-300 text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Trust Section */}
        {sortedItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-24 pt-16 border-t border-stone-200"
          >
            <div className="text-center mb-12">
              <h3 className="font-serif text-2xl text-stone-800 mb-4">Why Save to Wishlist?</h3>
              <p className="text-stone-600 max-w-2xl mx-auto">
                Keep track of artworks that inspire you and receive notifications about price changes and availability
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: Heart,
                  title: "Save Your Favorites",
                  description: "Build a personal collection of artworks that speak to you"
                },
                {
                  icon: Clock,
                  title: "Price Alerts",
                  description: "Get notified when items go on sale or become available"
                },
                {
                  icon: Share2,
                  title: "Share with Others",
                  description: "Share your curated wishlist with friends and family"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-stone-100 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-stone-600" />
                  </div>
                  <h4 className="font-medium text-stone-800 mb-3">{feature.title}</h4>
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
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white max-w-md w-full p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-xl text-stone-800">Share Your Wishlist</h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-2 hover:bg-stone-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => shareWishlist('facebook')}
                  className="flex items-center space-x-3 p-4 border border-stone-200 hover:bg-stone-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
                  <span className="font-medium">Facebook</span>
                </button>
                
                <button
                  onClick={() => shareWishlist('twitter')}
                  className="flex items-center space-x-3 p-4 border border-stone-200 hover:bg-stone-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-sky-500 rounded-full"></div>
                  <span className="font-medium">Twitter</span>
                </button>
                
                <button
                  onClick={() => shareWishlist('email')}
                  className="flex items-center space-x-3 p-4 border border-stone-200 hover:bg-stone-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-stone-600 rounded-full"></div>
                  <span className="font-medium">Email</span>
                </button>
                
                <button
                  onClick={() => shareWishlist('copy')}
                  className="flex items-center space-x-3 p-4 border border-stone-200 hover:bg-stone-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-amber-600 rounded-full"></div>
                  <span className="font-medium">Copy Link</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Wishlist;