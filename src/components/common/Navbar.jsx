// components/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef(null);
  const categoryDropdownRef = useRef(null);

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
    setIsOpen(false); // Close mobile menu on route change
    setSearchActive(false); // Close search on route change
    setCategoryDropdownOpen(false); // Close category dropdown on route change
  }, [location]);

  // Only check login status without adding complex login/logout functionality
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  // Focus input when search becomes active
  useEffect(() => {
    if (searchActive && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchActive]);

  const handleSearchToggle = () => {
    setSearchActive(!searchActive);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to shop page with search query
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchActive(false);
    }
  };

  const handleCategoryClick = (categorySlug) => {
    navigate(`/shop?category=${categorySlug}`);
    setCategoryDropdownOpen(false);
  };

  const handleSubcategoryClick = (categorySlug, subcategory) => {
    navigate(
      `/shop?category=${categorySlug}&subcategory=${subcategory
        .toLowerCase()
        .replace(" ", "-")}`
    );
    setCategoryDropdownOpen(false);
  };

  const handleClickOutside = (e) => {
    // Close search if clicking outside search area
    if (
      searchActive &&
      searchInputRef.current &&
      !searchInputRef.current.contains(e.target)
    ) {
      setSearchActive(false);
    }

    // Close category dropdown if clicking outside
    if (
      categoryDropdownOpen &&
      categoryDropdownRef.current &&
      !categoryDropdownRef.current.contains(e.target)
    ) {
      setCategoryDropdownOpen(false);
    }
  };

  // Add event listener for click outside
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchActive, categoryDropdownOpen]);

  // Handle escape key to close search and dropdown
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSearchActive(false);
        setCategoryDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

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
          <span className="font-cormorant text-xl md:text-2xl tracking-widest text-stone-800 hover:text-amber-700 transition-colors">
            KALASWATI
          </span>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center space-x-8">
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
              className="relative text-sm tracking-wider text-stone-700 hover:text-amber-700 transition-colors"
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
              className="flex items-center text-sm tracking-wider text-stone-700 hover:text-amber-700 transition-colors"
            >
              Categories
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                  categoryDropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            <AnimatePresence>
              {categoryDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-stone-100 py-4 z-50"
                >
                  <div className="grid grid-cols-1">
                    {categories.map((category) => (
                      <div key={category.slug} className="group">
                        <button
                          onClick={() => handleCategoryClick(category.slug)}
                          className="w-full text-left px-6 py-3 hover:bg-amber-50 transition-colors border-b border-stone-50 last:border-b-0"
                        >
                          <div className="font-medium text-stone-900 mb-1 font-cormorant text-lg">
                            {category.name}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {category.subcategories.map((sub) => (
                              <button
                                key={sub}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSubcategoryClick(category.slug, sub);
                                }}
                                className="text-xs text-stone-600 hover:text-amber-700 transition-colors"
                              >
                                {sub}
                              </button>
                            ))}
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          {/* Search Icon & Input */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {searchActive && (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "200px", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2"
                  onSubmit={handleSearchSubmit}
                >
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search artworks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-1 px-3 pr-8 rounded-full border border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700 bg-stone-50"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-amber-700"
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
                </motion.form>
              )}
            </AnimatePresence>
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

          {/* Wishlist Icon */}
          <Link
            to="/wishlist"
            className="relative flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors"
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
          </Link>

          {/* Cart Icon - Always visible but redirects to login if not logged in */}
          <Link
            to={isLoggedIn ? "/cart" : "/login"}
            className="relative flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors"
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
            {isLoggedIn && (
              <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            )}
          </Link>

          {/* Login Button */}
          <Link
            to="/login"
            className="hidden md:flex items-center justify-center text-sm tracking-wider text-stone-700 hover:text-amber-700 transition-colors"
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
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search artworks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-2 px-4 pr-10 rounded-md border border-amber-700 focus:outline-none focus:ring-1 focus:ring-amber-700 bg-white"
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-700"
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
                    className="text-sm py-2 tracking-wider text-stone-700 hover:text-amber-700 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Mobile Categories */}
                <div className="border-t pt-4">
                  <h3 className="text-sm font-medium mb-3 text-stone-900 font-cormorant">
                    Art Categories
                  </h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category.slug}>
                        <button
                          onClick={() => handleCategoryClick(category.slug)}
                          className="text-sm text-left hover:text-amber-700 transition-colors font-medium text-stone-800"
                        >
                          {category.name}
                        </button>
                        <div className="ml-4 mt-1 flex flex-wrap gap-2">
                          {category.subcategories.map((sub) => (
                            <button
                              key={sub}
                              onClick={() =>
                                handleSubcategoryClick(category.slug, sub)
                              }
                              className="text-xs text-stone-600 hover:text-amber-700 transition-colors"
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Action Links */}
                <div className="border-t pt-4 space-y-3">
                  <Link
                    to="/wishlist"
                    className="text-sm py-2 tracking-wider text-stone-700 hover:text-amber-700 transition-colors flex items-center"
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
                    to={isLoggedIn ? "/cart" : "/login"}
                    className="text-sm py-2 tracking-wider text-stone-700 hover:text-amber-700 transition-colors flex items-center"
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
                    className="text-sm py-2 tracking-wider text-stone-700 hover:text-amber-700 transition-colors flex items-center"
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
