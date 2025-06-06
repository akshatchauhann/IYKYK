import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Search, Heart, Eye, ShoppingBag, ChevronDown, X, Star } from "lucide-react";

const Shop = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState(new Set());
  const [visibleImages, setVisibleImages] = useState(new Set());

  const filters = [
    { id: "all", name: "All Collections", count: 48 },
    { id: "paintings", name: "Paintings", count: 18 },
    { id: "maps", name: "Antique Maps", count: 12 },
    { id: "posters", name: "Vintage Posters", count: 15 },
    { id: "sculptures", name: "Sculptures", count: 8 },
    { id: "prints", name: "Fine Prints", count: 10 }
  ];

  const sortOptions = [
    { id: "featured", name: "Featured" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "newest", name: "Newest First" },
    { id: "name", name: "Alphabetical" }
  ];

  const artworks = [
    {
      id: 1,
      title: "Renaissance Garden",
      artist: "Maria Castellano",
      price: 2850,
      originalPrice: 3200,
      category: "paintings",
      image: "/images/art-1.jpg",
      featured: true,
      rating: 4.9,
      reviews: 24,
      description: "A breathtaking oil painting capturing the essence of Italian Renaissance gardens.",
      dimensions: "24\" x 32\"",
      year: "2023",
      medium: "Oil on Canvas"
    },
    {
      id: 2,
      title: "Venetian Cartography, 1642",
      artist: "Historical Collection",
      price: 4200,
      category: "maps",
      image: "/images/art-2.jpg",
      featured: true,
      rating: 5.0,
      reviews: 12,
      description: "Rare Venetian maritime map showcasing Mediterranean trade routes.",
      dimensions: "18\" x 24\"",
      year: "1642",
      medium: "Hand-colored Engraving"
    },
    {
      id: 3,
      title: "Art Nouveau Exposition",
      artist: "Jules Chéret",
      price: 1850,
      category: "posters",
      image: "/images/art-3.jpg",
      rating: 4.8,
      reviews: 18,
      description: "Original lithographic poster from the 1900 Paris Exposition.",
      dimensions: "20\" x 30\"",
      year: "1900",
      medium: "Lithograph"
    },
    {
      id: 4,
      title: "Marble Serenity",
      artist: "Alessandro Volpe",
      price: 8500,
      category: "sculptures",
      image: "/images/art-1.jpg",
      rating: 4.9,
      reviews: 8,
      description: "Contemporary marble sculpture inspired by classical forms.",
      dimensions: "12\" x 8\" x 16\"",
      year: "2022",
      medium: "Carrara Marble"
    },
    {
      id: 5,
      title: "Botanical Studies III",
      artist: "Eleanor Hayes",
      price: 950,
      category: "prints",
      image: "/images/art-2.jpg",
      rating: 4.7,
      reviews: 32,
      description: "Limited edition botanical print from the Heritage Series.",
      dimensions: "16\" x 20\"",
      year: "2023",
      medium: "Archival Giclée Print"
    },
    {
      id: 6,
      title: "Parisian Café Culture",
      artist: "Henri Dubois",
      price: 3200,
      category: "paintings",
      image: "/images/art-3.jpg",
      rating: 4.8,
      reviews: 15,
      description: "Impressionist painting capturing the warmth of Parisian café life.",
      dimensions: "20\" x 26\"",
      year: "2023",
      medium: "Oil on Linen"
    }
  ];

  const filteredArtworks = artworks.filter(artwork => {
    const matchesFilter = selectedFilter === "all" || artwork.category === selectedFilter;
    const matchesSearch = artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const imageId = parseInt(entry.target.dataset.imageId);
          if (entry.isIntersecting) {
            setVisibleImages(prev => new Set([...prev, imageId]));
          } else {
            setVisibleImages(prev => {
              const newSet = new Set(prev);
              newSet.delete(imageId);
              return newSet;
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px'
      }
    );

    const imageElements = document.querySelectorAll('[data-image-id]');
    imageElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredArtworks]);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="container mx-auto px-4 max-w-7xl">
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
              The Collection
            </h1>
            
            <p className="text-xl text-stone-600 font-light leading-relaxed mb-8">
              Curated masterpieces from across centuries and continents
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center justify-center space-x-8 text-sm text-stone-500"
            >
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-amber-600 fill-current" />
                <span>Museum Quality</span>
              </div>
              <div className="w-px h-4 bg-stone-300" />
              <div className="flex items-center space-x-2">
                <span>Authenticated</span>
              </div>
              <div className="w-px h-4 bg-stone-300" />
              <div className="flex items-center space-x-2">
                <span>Worldwide Shipping</span>
              </div>
            </motion.div>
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
                placeholder="Search artworks, artists..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-stone-50 text-stone-800"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-stone-200 hover:border-stone-300 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
                <ChevronDown className={`w-4 h-4 transform transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-stone-200 focus:border-amber-600 focus:outline-none bg-white"
              >
                {sortOptions.map(option => (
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
                  {filters.map(filter => (
                    <button
                      key={filter.id}
                      onClick={() => setSelectedFilter(filter.id)}
                      className={`px-4 py-2 text-sm transition-all duration-300 ${
                        selectedFilter === filter.id
                          ? 'bg-stone-800 text-white'
                          : 'bg-white border border-stone-200 hover:border-stone-300 text-stone-700'
                      }`}
                    >
                      {filter.name} ({filter.count})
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
              Showing {filteredArtworks.length} of {artworks.length} artworks
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtworks.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
                data-image-id={artwork.id}
              >
                <div className="relative w-full h-64 overflow-hidden bg-stone-100">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className={`w-full h-full object-cover transform group-hover:scale-105 transition-all duration-[2000ms] ease-in-out ${
                      visibleImages.has(artwork.id) ? 'grayscale-0' : 'grayscale'
                    }`}
                  />
                  
                  {artwork.featured && (
                    <div className="absolute top-2 left-2 bg-amber-600 text-white px-2 py-1 text-xs tracking-wider">
                      FEATURED
                    </div>
                  )}

                  {artwork.originalPrice && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs tracking-wider">
                      SALE
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleFavorite(artwork.id)}
                        className="p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
                      >
                        <Heart 
                          className={`w-3 h-3 ${favorites.has(artwork.id) ? 'text-red-500 fill-current' : 'text-stone-600'}`} 
                        />
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
                      >
                        <Eye className="w-3 h-3 text-stone-600" />
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-stone-800 rounded-full shadow-lg hover:shadow-xl transition-shadow"
                      >
                        <ShoppingBag className="w-3 h-3 text-white" />
                      </motion.button>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 space-y-2">
                  <div className="flex items-center space-x-1 text-xs">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-2.5 h-2.5 ${i < Math.floor(artwork.rating) ? 'text-amber-400 fill-current' : 'text-stone-300'}`}
                        />
                      ))}
                    </div>
                    <span className="text-stone-500 text-xs">({artwork.reviews})</span>
                  </div>
                  
                  <div>
                    <h3 className="font-serif text-sm text-stone-800 mb-1 group-hover:text-amber-700 transition-colors line-clamp-1">
                      {artwork.title}
                    </h3>
                    <p className="text-stone-600 text-xs mb-1 line-clamp-1">{artwork.artist}</p>
                    <p className="text-xs text-stone-500 mb-2 line-clamp-1">{artwork.medium}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-stone-800">
                        ${artwork.price.toLocaleString()}
                      </span>
                      {artwork.originalPrice && (
                        <span className="text-xs text-stone-500 line-through">
                          ${artwork.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-xs text-amber-700 hover:text-amber-800 border-b border-amber-700 hover:border-amber-800 pb-1 transition-colors"
                    >
                      View
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-16"
          >
            <button className="group px-8 py-4 border border-stone-300 text-stone-700 hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-500">
              <span className="font-light tracking-wider">Load More Artworks</span>
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Shop;