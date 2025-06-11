// components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/authContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [mobileCategoryDropdownOpen, setMobileCategoryDropdownOpen] =
    useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [mobileExpandedCategory, setMobileExpandedCategory] = useState(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Smart Search States - using in-memory storage instead of localStorage
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);

  // Cart and notification states
  const [cartCount, setCartCount] = useState(3); // Example count
  const [notificationCount, setNotificationCount] = useState(2); // Example count
  const [wishlistCount, setWishlistCount] = useState(5); // Example count

  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef(null);
  const categoryDropdownRef = useRef(null);
  const suggestionsRef = useRef(null);
  const userDropdownRef = useRef(null);

  // Comprehensive suggestion database - artists, artworks, styles, periods
  const searchDatabase = [
    // Famous Artists
    "Vincent van Gogh",
    "Pablo Picasso",
    "Leonardo da Vinci",
    "Claude Monet",
    "Salvador Dalí",
    "Frida Kahlo",
    "Michelangelo",
    "Andy Warhol",
    "Georgia O'Keeffe",
    "Jackson Pollock",
    "Henri Matisse",
    "Paul Cézanne",
    "Edgar Degas",
    "Pierre-Auguste Renoir",
    "Wassily Kandinsky",
    "Gustav Klimt",
    "Johannes Vermeer",
    "Rembrandt van Rijn",
    "Caravaggio",
    "Van Gogh",
    "Picasso",
    "Da Vinci",
    "Monet",
    "Dalí",
    "Kahlo",
    "Matisse",
    "Degas",
    "Renoir",
    "Paul Gauguin",
    "Edvard Munch",
    "Raphael",
    "Botticelli",
    "Turner",
    "Constable",
    "Manet",
    "Pissarro",
    "Sisley",
    "Caillebotte",
    "Mary Cassatt",
    "Berthe Morisot",

    // Art Movements & Styles
    "Renaissance",
    "Impressionism",
    "Post-Impressionism",
    "Cubism",
    "Surrealism",
    "Abstract Expressionism",
    "Pop Art",
    "Baroque",
    "Neoclassicism",
    "Romanticism",
    "Art Nouveau",
    "Art Deco",
    "Minimalism",
    "Contemporary Art",
    "Modern Art",
    "Abstract Art",
    "Landscape Painting",
    "Portrait",
    "Still Life",
    "Genre Painting",
    "Fauvism",
    "Expressionism",
    "Dadaism",
    "Futurism",
    "Pointillism",
    "Symbolism",

    // Famous Artworks
    "Starry Night",
    "Mona Lisa",
    "The Scream",
    "Girl with a Pearl Earring",
    "The Persistence of Memory",
    "Guernica",
    "The Great Wave",
    "American Gothic",
    "The Kiss",
    "Water Lilies",
    "Sunflowers",
    "The Birth of Venus",
    "The Last Supper",
    "Campbell's Soup Cans",
    "The Starry Night",
    "Las Meninas",
    "The Night Watch",
    "Liberty Leading the People",
    "The Thinker",
    "David",
    "Pietà",
    "The Creation of Adam",
    "Café Terrace at Night",

    // Art Categories & Mediums
    "Oil Painting",
    "Watercolor",
    "Acrylic Painting",
    "Charcoal Drawing",
    "Ink Drawing",
    "Photography",
    "Sculpture",
    "Bronze Sculpture",
    "Marble Sculpture",
    "Ceramic",
    "Printmaking",
    "Etching",
    "Lithograph",
    "Woodcut",
    "Engraving",
    "Screen Print",
    "Mixed Media",
    "Collage",
    "Pastel",
    "Gouache",
    "Tempera",
    "Fresco",

    // Map Categories
    "Antique Maps",
    "World Maps",
    "City Maps",
    "Maritime Charts",
    "Historical Maps",
    "Vintage Atlas",
    "Cartography",
    "Geographic Maps",
    "Topographic Maps",
    "Navigation Charts",
    "Colonial Maps",
    "Explorer Maps",
    "Trade Route Maps",
    "Celestial Maps",
    "Star Charts",

    // Poster Categories
    "Vintage Posters",
    "Travel Posters",
    "Art Nouveau Posters",
    "Movie Posters",
    "Advertisement Posters",
    "Political Posters",
    "Exhibition Posters",
    "Concert Posters",
    "Railway Posters",
    "Airline Posters",
    "Tourism Posters",
    "Propaganda Posters",

    // Subjects & Themes
    "Landscape",
    "Seascape",
    "Cityscape",
    "Portrait",
    "Self Portrait",
    "Still Life",
    "Abstract",
    "Figurative",
    "Botanical",
    "Animal",
    "Architecture",
    "Nature",
    "Floral",
    "Garden",
    "Mountains",
    "Ocean",
    "Forest",
    "Desert",
    "Urban",
    "Pastoral",
    "Religious",
    "Mythology",
    "Historical",
    "Nude",
    "Interior",

    // Time Periods
    "Medieval Art",
    "Gothic Art",
    "Byzantine Art",
    "Islamic Art",
    "Asian Art",
    "Ancient Art",
    "Classical Art",
    "Victorian Art",
    "Edwardian Art",
    "Art Deco",
    "Mid-Century Modern",
    "Contemporary",
    "21st Century Art",
    "20th Century Art",

    // Colors & Moods
    "Blue Period",
    "Rose Period",
    "Monochrome",
    "Colorful",
    "Black and White",
    "Vibrant",
    "Pastel",
    "Earth Tones",
    "Bold Colors",
    "Muted Tones",
    "Sepia",
    "Warm Tones",
    "Cool Tones",
    "Neutral Colors",
    "Bright Colors",
    "Dark Palette",
  ];

  // Popular searches
  const popularSearches = [
    "Van Gogh",
    "Monet",
    "Abstract Art",
    "Landscape",
    "Vintage Maps",
    "Travel Posters",
  ];

  // Updated categories to match art gallery theme
  const categories = [
    {
      name: "Paintings",
      slug: "paintings",
      subcategories: ["Renaissance", "Baroque", "Contemporary", "Abstract"],
    },
    {
      name: "Antique Maps",
      slug: "maps",
      subcategories: [
        "World Maps",
        "City Plans",
        "Maritime Charts",
        "Historical",
      ],
    },
    {
      name: "Vintage Posters",
      slug: "posters",
      subcategories: ["Art Nouveau", "Travel", "Advertisement", "Political"],
    },
    {
      name: "Sculptures",
      slug: "sculptures",
      subcategories: ["Classical", "Modern", "Bronze", "Marble"],
    },
    {
      name: "Fine Prints",
      slug: "prints",
      subcategories: ["Etchings", "Lithographs", "Woodcuts", "Engravings"],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setSearchActive(false);
    setCategoryDropdownOpen(false);
    setMobileCategoryDropdownOpen(false);
    setExpandedCategory(null);
    setMobileExpandedCategory(null);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
    setUserDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    // Load search history from localStorage
    const savedHistory = localStorage.getItem("searchHistory");
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error("Error parsing search history:", error);
        setSearchHistory([]);
      }
    }

    const savedRecent = localStorage.getItem("recentSearches");
    if (savedRecent) {
      try {
        setRecentSearches(JSON.parse(savedRecent));
      } catch (error) {
        console.error("Error parsing recent searches:", error);
        setRecentSearches([]);
      }
    }
  }, []);

  useEffect(() => {
    if (searchActive && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchActive]);

  // Save search to history
  const saveSearchToHistory = (query) => {
    if (!query || !query.trim()) return;

    const searchItem = {
      query: query.trim(),
      timestamp: new Date().toISOString(),
      id: Date.now(),
    };

    const updatedHistory = [
      searchItem,
      ...searchHistory.filter((item) => item.query !== query.trim()),
    ].slice(0, 10);
    setSearchHistory(updatedHistory);
    localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));

    // Update recent searches (simpler format)
    const updatedRecent = [
      query.trim(),
      ...recentSearches.filter((item) => item !== query.trim()),
    ].slice(0, 8);
    setRecentSearches(updatedRecent);
    localStorage.setItem("recentSearches", JSON.stringify(updatedRecent));
  };

  const handleSearchToggle = () => {
    setSearchActive(!searchActive);
    if (!searchActive) {
      setShowSuggestions(true);
      setSelectedSuggestionIndex(-1);
    } else {
      setShowSuggestions(false);
      setSelectedSuggestionIndex(-1);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      saveSearchToHistory(query);
      navigate(`/shop?search=${encodeURIComponent(query)}`);
      setSearchQuery("");
      setSearchActive(false);
      setShowSuggestions(false);
      setSelectedSuggestionIndex(-1);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
    // Auto-submit the suggestion
    setTimeout(() => {
      saveSearchToHistory(suggestion);
      navigate(`/shop?search=${encodeURIComponent(suggestion)}`);
      setSearchQuery("");
      setSearchActive(false);
    }, 100);
  };

  const handleRecentSearchClick = (recentSearch) => {
    setSearchQuery(recentSearch);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
    setTimeout(() => {
      navigate(`/shop?search=${encodeURIComponent(recentSearch)}`);
      setSearchQuery("");
      setSearchActive(false);
    }, 100);
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    setRecentSearches([]);
    localStorage.removeItem("searchHistory");
    localStorage.removeItem("recentSearches");
  };

  // Smart autocomplete function - finds matches from the beginning of words
  const getSmartSuggestions = () => {
    if (!searchQuery || searchQuery.length < 1) return [];

    const query = searchQuery.toLowerCase().trim();
    const suggestions = [];

    // Exact matches first (starts with query)
    const exactMatches = searchDatabase.filter((item) =>
      item.toLowerCase().startsWith(query)
    );

    // Partial word matches (matches within words)
    const wordMatches = searchDatabase.filter((item) => {
      const words = item.toLowerCase().split(" ");
      return (
        words.some((word) => word.startsWith(query)) &&
        !exactMatches.includes(item)
      );
    });

    // Contains matches (less priority)
    const containsMatches = searchDatabase.filter(
      (item) =>
        item.toLowerCase().includes(query) &&
        !exactMatches.includes(item) &&
        !wordMatches.includes(item)
    );

    // Combine all matches with priority order
    suggestions.push(...exactMatches.slice(0, 4));
    suggestions.push(...wordMatches.slice(0, 3));
    suggestions.push(...containsMatches.slice(0, 2));

    return suggestions.slice(0, 8); // Limit to 8 suggestions
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(true);
    setSelectedSuggestionIndex(-1);
  };

  const handleCategoryClick = (categorySlug) => {
    navigate(`/shop?category=${categorySlug}`);
    setCategoryDropdownOpen(false);
    setMobileCategoryDropdownOpen(false);
    setExpandedCategory(null);
    setMobileExpandedCategory(null);
  };

  const handleSubcategoryClick = (categorySlug, subcategory) => {
    navigate(
      `/shop?category=${categorySlug}&subcategory=${subcategory
        .toLowerCase()
        .replace(" ", "-")}`
    );
    setCategoryDropdownOpen(false);
    setMobileCategoryDropdownOpen(false);
    setExpandedCategory(null);
    setMobileExpandedCategory(null);
  };

  const handleCategoryExpand = (categorySlug, e) => {
    e.stopPropagation();
    setExpandedCategory(
      expandedCategory === categorySlug ? null : categorySlug
    );
  };

  const handleMobileCategoryExpand = (categorySlug) => {
    setMobileExpandedCategory(
      mobileExpandedCategory === categorySlug ? null : categorySlug
    );
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate("/");
  };

  const handleClickOutside = (e) => {
    // Close search if clicking outside search area (but not on suggestions)
    if (
      searchActive &&
      searchInputRef.current &&
      !searchInputRef.current.contains(e.target) &&
      (!suggestionsRef.current || !suggestionsRef.current.contains(e.target))
    ) {
      setSearchActive(false);
      setShowSuggestions(false);
      setSelectedSuggestionIndex(-1);
    }

    // Close category dropdown if clicking outside
    if (
      categoryDropdownOpen &&
      categoryDropdownRef.current &&
      !categoryDropdownRef.current.contains(e.target)
    ) {
      setCategoryDropdownOpen(false);
      setExpandedCategory(null);
    }

    // Close user dropdown if clicking outside
    if (
      userDropdownOpen &&
      userDropdownRef.current &&
      !userDropdownRef.current.contains(e.target)
    ) {
      setUserDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchActive, categoryDropdownOpen, userDropdownOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSearchActive(false);
        setCategoryDropdownOpen(false);
        setMobileCategoryDropdownOpen(false);
        setExpandedCategory(null);
        setMobileExpandedCategory(null);
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
        setUserDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // Keyboard navigation for suggestions
  const handleKeyDown = (e) => {
    const suggestions = getSmartSuggestions();
    const totalSuggestions = suggestions.length;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) =>
        prev < totalSuggestions - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) =>
        prev > 0 ? prev - 1 : totalSuggestions - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (
        selectedSuggestionIndex >= 0 &&
        suggestions[selectedSuggestionIndex]
      ) {
        handleSuggestionClick(suggestions[selectedSuggestionIndex]);
      } else {
        handleSearchSubmit(e);
      }
    } else if (e.key === "Tab") {
      if (
        selectedSuggestionIndex >= 0 &&
        suggestions[selectedSuggestionIndex]
      ) {
        e.preventDefault();
        setSearchQuery(suggestions[selectedSuggestionIndex]);
        setSelectedSuggestionIndex(-1);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-out ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-stone-200/60"
          : "bg-white/70 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <span className="font-thin text-xl md:text-2xl tracking-[0.3em] text-stone-800 hover:text-amber-700 transition-all duration-500 ease-out font-sans">
            KALASWATI
          </span>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {[
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: "Collections", path: "/collection" },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative text-sm font-light tracking-[0.15em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans uppercase"
            >
              {location.pathname === item.path && (
                <motion.span
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-700"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
              {item.name}
            </Link>
          ))}

          {/* Categories Dropdown */}
          <div className="relative" ref={categoryDropdownRef}>
            <button
              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              className="flex items-center text-sm font-light tracking-[0.15em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans uppercase"
            >
              Categories
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3 h-3 ml-2 opacity-60"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
                animate={{ rotate: categoryDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </motion.svg>
            </button>

            <AnimatePresence>
              {categoryDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.94 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.23, 1, 0.32, 1],
                    staggerChildren: 0.08,
                    delayChildren: 0.1,
                  }}
                  className="absolute top-full left-0 w-80 bg-white/95 backdrop-blur-sm shadow-2xl border-t-2 border-stone-100 py-4 z-50 overflow-hidden"
                  style={{
                    boxShadow:
                      "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 10px 20px -5px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  {categories.map((category, index) => (
                    <motion.div
                      key={category.slug}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.08,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="border-b border-stone-50 last:border-b-0"
                    >
                      <div className="flex items-center">
                        <button
                          onClick={() => handleCategoryClick(category.slug)}
                          className="group flex-1 text-left px-8 py-3 hover:bg-gradient-to-r hover:from-amber-50/70 hover:to-amber-100/40 transition-all duration-500 ease-out"
                        >
                          <span className="text-sm font-extralight tracking-[0.1em] text-stone-700 group-hover:text-amber-800 transition-all duration-500 font-sans uppercase">
                            {category.name}
                          </span>
                        </button>

                        <button
                          onClick={(e) =>
                            handleCategoryExpand(category.slug, e)
                          }
                          className="px-4 py-3 hover:bg-amber-50/50 transition-all duration-300"
                        >
                          <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 text-stone-400 hover:text-amber-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                            animate={{
                              rotate:
                                expandedCategory === category.slug ? 90 : 0,
                            }}
                            transition={{
                              duration: 0.3,
                              ease: [0.23, 1, 0.32, 1],
                            }}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </motion.svg>
                        </button>
                      </div>

                      <AnimatePresence>
                        {expandedCategory === category.slug && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.23, 1, 0.32, 1],
                            }}
                            className="bg-stone-50/30 border-t border-stone-100"
                          >
                            {category.subcategories.map(
                              (subcategory, subIndex) => (
                                <motion.button
                                  key={subcategory}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.3,
                                    delay: subIndex * 0.05,
                                    ease: [0.23, 1, 0.32, 1],
                                  }}
                                  onClick={() =>
                                    handleSubcategoryClick(
                                      category.slug,
                                      subcategory
                                    )
                                  }
                                  className="group w-full text-left px-12 py-2 hover:bg-gradient-to-r hover:from-amber-100/50 hover:to-amber-50/30 transition-all duration-400 ease-out"
                                >
                                  <span className="text-xs font-light tracking-[0.08em] text-stone-600 group-hover:text-amber-700 transition-all duration-400 font-sans">
                                    {subcategory}
                                  </span>
                                </motion.button>
                              )
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative text-sm font-light tracking-[0.15em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans uppercase"
            >
              {location.pathname === item.path && (
                <motion.span
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-700"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          {/* Smart Search Component */}
          <div className="relative flex items-center">
            {/* Search Input */}
            <AnimatePresence>
              {searchActive && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "160px", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2"
                >
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search artists, artworks, styles..."
                      value={searchQuery}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      className="w-full py-1 px-3 pr-8 rounded-full border border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700 bg-stone-50 text-sm"
                      autoComplete="off"
                    />

                    {/* Search Submit Button */}
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-amber-700 hover:text-amber-800 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                        />
                      </svg>
                    </button>
                  </form>

                  {/* Smart Suggestions Dropdown */}
                  <AnimatePresence>
                    {showSuggestions &&
                      (searchQuery || recentSearches.length > 0) && (
                        <motion.div
                          ref={suggestionsRef}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm shadow-xl border border-stone-200 rounded-lg py-2 z-50 max-h-80 overflow-y-auto"
                        >
                          {/* Smart Suggestions */}
                          {searchQuery && getSmartSuggestions().length > 0 && (
                            <div className="border-b border-stone-100 pb-2 mb-2">
                              <div className="px-4 py-1 text-xs font-medium text-stone-500 uppercase tracking-wider">
                                Suggestions
                              </div>
                              {getSmartSuggestions().map(
                                (suggestion, index) => (
                                  <button
                                    key={index}
                                    onClick={() =>
                                      handleSuggestionClick(suggestion)
                                    }
                                    className={`w-full text-left px-4 py-2 text-sm text-stone-700 transition-colors flex items-center group ${
                                      selectedSuggestionIndex === index
                                        ? "bg-amber-100/70 text-amber-800"
                                        : "hover:bg-amber-50/50 hover:text-amber-800"
                                    }`}
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className={`w-4 h-4 mr-3 transition-colors ${
                                        selectedSuggestionIndex === index
                                          ? "text-amber-600"
                                          : "text-stone-400 group-hover:text-amber-600"
                                      }`}
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                                      />
                                    </svg>
                                    <span className="flex-1">{suggestion}</span>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className={`w-3 h-3 transition-colors ${
                                        selectedSuggestionIndex === index
                                          ? "text-amber-500"
                                          : "text-stone-300 group-hover:text-amber-500"
                                      }`}
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                  </button>
                                )
                              )}
                            </div>
                          )}

                          {/* Recent Searches */}
                          {!searchQuery && recentSearches.length > 0 && (
                            <div className="border-b border-stone-100 pb-2 mb-2">
                              <div className="px-4 py-1 text-xs font-medium text-stone-500 uppercase tracking-wider flex items-center justify-between">
                                Recent Searches
                                <button
                                  onClick={clearSearchHistory}
                                  className="text-amber-600 hover:text-amber-700 font-normal normal-case text-xs transition-colors"
                                >
                                  Clear
                                </button>
                              </div>
                              {recentSearches.map((recent, index) => (
                                <button
                                  key={index}
                                  onClick={() =>
                                    handleRecentSearchClick(recent)
                                  }
                                  className="w-full text-left px-4 py-2 hover:bg-amber-50/50 text-sm text-stone-700 hover:text-amber-800 transition-colors flex items-center group"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 mr-3 text-stone-400 group-hover:text-amber-600 transition-colors"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={1.5}
                                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                  </svg>
                                  {recent}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Popular Searches */}
                          {!searchQuery && (
                            <div>
                              <div className="px-4 py-1 text-xs font-medium text-stone-500 uppercase tracking-wider">
                                Popular Searches
                              </div>
                              {popularSearches.map((popular, index) => (
                                <button
                                  key={index}
                                  onClick={() => handleSuggestionClick(popular)}
                                  className="w-full text-left px-4 py-2 hover:bg-amber-50/50 text-sm text-stone-700 hover:text-amber-800 transition-colors flex items-center group"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 mr-3 text-stone-400 group-hover:text-amber-600 transition-colors"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={1.5}
                                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                    />
                                  </svg>
                                  {popular}
                                </button>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Search Toggle Button - Same aesthetic as original */}
            <button
              className={`flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors ${
                searchActive ? "text-amber-700" : ""
              }`}
              onClick={handleSearchToggle}
              aria-label="Search"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </button>
          </div>

          {/* Conditional rendering based on login status */}
          {isLoggedIn ? (
            <>
              {/* Notifications Button */}
              <button
                onClick={() => navigate("/notifications")}
                className="relative flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors"
                aria-label="Notifications"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                {notificationCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                    {notificationCount > 9 ? "9+" : notificationCount}
                  </span>
                )}
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => navigate("/wishlist")}
                className="relative flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors"
                aria-label="Wishlist"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlistCount > 9 ? "9+" : wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                onClick={() => navigate("/cart")}
                className="relative flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors"
                aria-label="Cart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>

              {/* User Profile Dropdown */}
              <div className="relative" ref={userDropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors"
                  aria-label="User menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.94 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="absolute top-full right-0 w-48 bg-white/95 backdrop-blur-sm shadow-2xl border border-stone-200 rounded-lg py-2 z-50 overflow-hidden"
                      style={{
                        boxShadow:
                          "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 10px 20px -5px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <div className="px-4 py-3 border-b border-stone-100">
                        <p className="text-sm font-medium text-stone-800">
                          John Doe
                        </p>
                        <p className="text-xs text-stone-500">
                          john.doe@example.com
                        </p>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-amber-50/50 hover:text-amber-800 transition-colors"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 mr-3 text-stone-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                          My Profile
                        </Link>

                        <Link
                          to="/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-amber-50/50 hover:text-amber-800 transition-colors"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 mr-3 text-stone-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M16 11V7a4 4 0 00-8 0v4M8 11v6a2 2 0 002 2h4a2 2 0 002-2v-6M8 11h8"
                            />
                          </svg>
                          My Orders
                        </Link>

                        <Link
                          to="/settings"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-amber-50/50 hover:text-amber-800 transition-colors"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 mr-3 text-stone-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          Settings
                        </Link>
                      </div>

                      <div className="border-t border-stone-100 py-1">
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-stone-700 hover:bg-amber-50/50 hover:text-amber-800 transition-colors"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 mr-3 text-stone-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            /* Login Button for non-logged in users */
            <Link
              to="/login"
              className="hidden md:flex items-center justify-center text-sm font-light tracking-[0.15em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans uppercase"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                />
              </svg>
              Login
            </Link>
          )}

          {/* Hamburger icon */}
          <button
            className="md:hidden flex items-center justify-center focus:outline-none text-stone-700"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-stone-200/50"
          >
            <div className="container mx-auto px-4 py-4">
              {/* Mobile Smart Search */}
              <form onSubmit={handleSearchSubmit} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search artists, artworks, styles..."
                    value={searchQuery}
                    onChange={handleInputChange}
                    className="w-full py-2 px-4 pr-10 rounded-md border border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700 bg-white"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-700 hover:text-amber-800 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Mobile Search Suggestions */}
                <AnimatePresence>
                  {searchQuery && getSmartSuggestions().length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-2 bg-white border border-stone-200 rounded-lg shadow-lg overflow-hidden"
                    >
                      {getSmartSuggestions()
                        .slice(0, 5)
                        .map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="w-full text-left px-4 py-3 hover:bg-amber-50/50 text-sm text-stone-700 hover:text-amber-800 transition-colors flex items-center border-b border-stone-100 last:border-b-0"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-4 h-4 mr-3 text-stone-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                              />
                            </svg>
                            {suggestion}
                          </button>
                        ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              <nav className="flex flex-col space-y-4">
                {[
                  { name: "Home", path: "/" },
                  { name: "Shop", path: "/shop" },
                  { name: "Collections", path: "/collection" },
                  { name: "About", path: "/about" },
                  { name: "Contact", path: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans"
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Mobile Categories Button */}
                <div>
                  <button
                    onClick={() =>
                      setMobileCategoryDropdownOpen(!mobileCategoryDropdownOpen)
                    }
                    className="flex items-center text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans"
                  >
                    Categories
                    <motion.svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3 h-3 ml-2 opacity-60"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1}
                      animate={{ rotate: mobileCategoryDropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </motion.svg>
                  </button>

                  <AnimatePresence>
                    {mobileCategoryDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        className="ml-4 mt-2 space-y-1 border-l-2 border-amber-100 pl-4"
                      >
                        {categories.map((category) => (
                          <div key={category.slug}>
                            <div className="flex items-center">
                              <button
                                onClick={() =>
                                  handleCategoryClick(category.slug)
                                }
                                className="flex-1 text-left text-sm py-3 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 hover:bg-gradient-to-r hover:from-amber-50/30 hover:to-transparent rounded-xl px-4 transition-all duration-500 ease-out font-sans uppercase"
                              >
                                {category.name}
                              </button>

                              <button
                                onClick={() =>
                                  handleMobileCategoryExpand(category.slug)
                                }
                                className="px-3 py-3 hover:bg-amber-50/50 rounded-lg transition-all duration-300"
                              >
                                <motion.svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="w-4 h-4 text-stone-400 hover:text-amber-600"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={1.5}
                                  animate={{
                                    rotate:
                                      mobileExpandedCategory === category.slug
                                        ? 90
                                        : 0,
                                  }}
                                  transition={{
                                    duration: 0.3,
                                    ease: [0.23, 1, 0.32, 1],
                                  }}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                  />
                                </motion.svg>
                              </button>
                            </div>

                            <AnimatePresence>
                              {mobileExpandedCategory === category.slug && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{
                                    duration: 0.3,
                                    ease: [0.23, 1, 0.32, 1],
                                  }}
                                  className="ml-6 mt-1 space-y-1"
                                >
                                  {category.subcategories.map(
                                    (subcategory, subIndex) => (
                                      <motion.button
                                        key={subcategory}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                          duration: 0.3,
                                          delay: subIndex * 0.05,
                                          ease: [0.23, 1, 0.32, 1],
                                        }}
                                        onClick={() =>
                                          handleSubcategoryClick(
                                            category.slug,
                                            subcategory
                                          )
                                        }
                                        className="block w-full text-left text-xs py-2 px-4 font-light tracking-[0.08em] text-stone-500 hover:text-amber-600 hover:bg-amber-50/20 rounded-lg transition-all duration-400 ease-out font-sans"
                                      >
                                        {subcategory}
                                      </motion.button>
                                    )
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Action Links - Conditional based on login status */}
                <div className="border-t pt-4 space-y-3">
                  {isLoggedIn ? (
                    <>
                      {/* Mobile User Info */}
                      <div className="px-4 py-3 bg-stone-50/50 rounded-lg border border-stone-200">
                        <p className="text-sm font-medium text-stone-800">
                          John Doe
                        </p>
                        <p className="text-xs text-stone-500">
                          john.doe@example.com
                        </p>
                      </div>

                      {/* Mobile User Actions */}
                      <Link
                        to="/profile"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        My Profile
                      </Link>

                      <Link
                        to="/orders"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M16 11V7a4 4 0 00-8 0v4M8 11v6a2 2 0 002 2h4a2 2 0 002-2v-6M8 11h8"
                          />
                        </svg>
                        My Orders
                      </Link>

                      <Link
                        to="/notifications"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                          />
                        </svg>
                        Notifications
                        {notificationCount > 0 && (
                          <span className="ml-auto bg-amber-600 text-white text-xs font-medium rounded-full px-2 py-1">
                            {notificationCount}
                          </span>
                        )}
                      </Link>

                      <Link
                        to="/wishlist"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                        Wishlist
                        {wishlistCount > 0 && (
                          <span className="ml-auto bg-amber-600 text-white text-xs font-medium rounded-full px-2 py-1">
                            {wishlistCount}
                          </span>
                        )}
                      </Link>

                      <Link
                        to="/cart"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                          />
                        </svg>
                        Cart
                        {cartCount > 0 && (
                          <span className="ml-auto bg-amber-600 text-white text-xs font-medium rounded-full px-2 py-1">
                            {cartCount}
                          </span>
                        )}
                      </Link>

                      <Link
                        to="/settings"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        Settings
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      {/* Mobile actions for non-logged in users */}
                      <Link
                        to="/wishlist"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                        Wishlist
                      </Link>

                      <Link
                        to="/cart"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                          />
                        </svg>
                        Cart
                      </Link>

                      <Link
                        to="/login"
                        className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                          />
                        </svg>
                        Login
                      </Link>
                    </>
                  )}
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
