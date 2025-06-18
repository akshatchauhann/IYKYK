// components/Navbar.jsx
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import UserProfileDropdown from "./userProfileDropdown";
import CategoryDropdown from "./categoryDropdown";
import SearchComponent from "./SearchComponent";

// Constants
const NAVIGATION_ITEMS = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" }
];

const SECONDARY_NAV_ITEMS = [
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" }
];

const MOBILE_NAV_ITEMS = ["Home", "Shop", "About", "Contact"];

// Icon components for better performance
const HamburgerIcon = ({ isOpen }) => (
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
);

const NotificationIcon = () => (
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
);

const WishlistIcon = () => (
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
);

const CartIcon = () => (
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
);

const UserIcon = () => (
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
);

const LogoutIcon = () => (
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
);

// Badge component for counts
const CountBadge = ({ count }) => {
  if (count <= 0) return null;
  
  return (
    <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
      {count > 9 ? "9+" : count}
    </span>
  );
};

// Action button component
const ActionButton = ({ onClick, icon: Icon, count, ariaLabel, className = "" }) => (
  <button
    onClick={onClick}
    className={`relative flex items-center justify-center text-stone-700 hover:text-amber-700 transition-colors ${className}`}
    aria-label={ariaLabel}
  >
    <Icon />
    <CountBadge count={count} />
  </button>
);

// Navigation link component
const NavLink = ({ item, currentPath }) => (
  <Link
    to={item.path}
    className="relative text-sm font-light tracking-[0.15em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans uppercase"
  >
    {currentPath === item.path && (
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
);

const Navbar = () => {
  // State management
  const [state, setState] = useState({
    isOpen: false,
    scrolled: false,
    categoryDropdownOpen: false,
    mobileCategoryDropdownOpen: false,
    expandedCategory: null,
    mobileExpandedCategory: null,
    userDropdownOpen: false,
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Mock counts - in real app, these would come from context/props
  const counts = useMemo(() => ({
    cart: 3,
    notification: 2,
    wishlist: 5,
  }), []);

  const location = useLocation();
  const navigate = useNavigate();
  const categoryDropdownRef = useRef(null);
  const userDropdownRef = useRef(null);

  // Memoized header classes
  const headerClasses = useMemo(() => 
    `fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-out ${
      state.scrolled
        ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-stone-200/60"
        : "bg-white/70 backdrop-blur-sm"
    }`, [state.scrolled]
  );

  // Event handlers
  const handleScroll = useCallback(() => {
    setState(prev => ({ ...prev, scrolled: window.scrollY > 50 }));
  }, []);

  const resetAllStates = useCallback(() => {
    setState(prev => ({
      ...prev,
      isOpen: false,
      categoryDropdownOpen: false,
      mobileCategoryDropdownOpen: false,
      expandedCategory: null,
      mobileExpandedCategory: null,
      userDropdownOpen: false,
    }));
    
    // Reset search state
    window.resetSearchState?.();
  }, []);

  const updateState = useCallback((updates) => {
    setState(prev => ({ ...prev, ...updates }));
  }, []);

  const handleCategoryClick = useCallback((categorySlug) => {
    navigate(`/shop?category=${categorySlug}`);
    updateState({
      categoryDropdownOpen: false,
      mobileCategoryDropdownOpen: false,
      expandedCategory: null,
      mobileExpandedCategory: null,
    });
  }, [navigate, updateState]);

  const handleSubcategoryClick = useCallback((categorySlug, subcategory) => {
    navigate(`/shop?category=${categorySlug}&subcategory=${subcategory.toLowerCase().replace(" ", "-")}`);
    updateState({
      categoryDropdownOpen: false,
      mobileCategoryDropdownOpen: false,
      expandedCategory: null,
      mobileExpandedCategory: null,
    });
  }, [navigate, updateState]);

  const handleCategoryExpand = useCallback((categorySlug, e) => {
    e.stopPropagation();
    updateState({
      expandedCategory: state.expandedCategory === categorySlug ? null : categorySlug
    });
  }, [state.expandedCategory, updateState]);

  const handleMobileCategoryExpand = useCallback((categorySlug) => {
    updateState({
      mobileExpandedCategory: state.mobileExpandedCategory === categorySlug ? null : categorySlug
    });
  }, [state.mobileExpandedCategory, updateState]);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    updateState({ userDropdownOpen: false });
    navigate("/");
  }, [navigate, updateState]);

  const handleClickOutside = useCallback((e) => {
    if (
      state.categoryDropdownOpen &&
      categoryDropdownRef.current &&
      !categoryDropdownRef.current.contains(e.target)
    ) {
      updateState({ categoryDropdownOpen: false, expandedCategory: null });
    }

    if (
      state.userDropdownOpen &&
      userDropdownRef.current &&
      !userDropdownRef.current.contains(e.target)
    ) {
      updateState({ userDropdownOpen: false });
    }
  }, [state.categoryDropdownOpen, state.userDropdownOpen, updateState]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") {
      updateState({
        categoryDropdownOpen: false,
        mobileCategoryDropdownOpen: false,
        expandedCategory: null,
        mobileExpandedCategory: null,
        userDropdownOpen: false,
      });
    }
  }, [updateState]);

  const toggleMobileMenu = useCallback(() => {
    updateState({ isOpen: !state.isOpen });
  }, [state.isOpen, updateState]);

  // Navigation handlers
  const navigationHandlers = useMemo(() => ({
    notifications: () => navigate("/notifications"),
    wishlist: () => navigate("/wishlist"),
    cart: () => navigate("/cart"),
  }), [navigate]);

  // Effects
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    resetAllStates();
  }, [location, resetAllStates]);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Render logged-in user actions
  const renderUserActions = () => (
    <>
      <ActionButton
        onClick={navigationHandlers.notifications}
        icon={NotificationIcon}
        count={counts.notification}
        ariaLabel="Notifications"
      />
      <ActionButton
        onClick={navigationHandlers.wishlist}
        icon={WishlistIcon}
        count={counts.wishlist}
        ariaLabel="Wishlist"
      />
      <ActionButton
        onClick={navigationHandlers.cart}
        icon={CartIcon}
        count={counts.cart}
        ariaLabel="Cart"
      />
      <UserProfileDropdown
        userDropdownOpen={state.userDropdownOpen}
        setUserDropdownOpen={(open) => updateState({ userDropdownOpen: open })}
        handleLogout={handleLogout}
        userDropdownRef={userDropdownRef}
      />
    </>
  );

  // Render guest login link
  const renderGuestActions = () => (
    <Link
      to="/login"
      className="hidden md:flex items-center justify-center text-sm font-light tracking-[0.15em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans uppercase"
    >
      <UserIcon />
      Login
    </Link>
  );

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <span className="font-thin text-xl md:text-2xl tracking-[0.3em] text-stone-800 hover:text-amber-700 transition-all duration-500 ease-out font-sans">
            KALASWATI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAVIGATION_ITEMS.map((item) => (
            <NavLink key={item.name} item={item} currentPath={location.pathname} />
          ))}

          <CategoryDropdown
            mode="desktop"
            categoryDropdownRef={categoryDropdownRef}
            categoryDropdownOpen={state.categoryDropdownOpen}
            setCategoryDropdownOpen={(open) => updateState({ categoryDropdownOpen: open })}
            expandedCategory={state.expandedCategory}
            handleCategoryClick={handleCategoryClick}
            handleCategoryExpand={handleCategoryExpand}
            handleSubcategoryClick={handleSubcategoryClick}
          />

          {SECONDARY_NAV_ITEMS.map((item) => (
            <NavLink key={item.name} item={item} currentPath={location.pathname} />
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          {/* Desktop Search - Always show on desktop */}
          <SearchComponent mode="desktop" isLoggedIn={isLoggedIn} />
          {isLoggedIn ? renderUserActions() : renderGuestActions()}
          
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden flex items-center justify-center focus:outline-none text-stone-700"
            onClick={toggleMobileMenu}
            aria-expanded={state.isOpen}
            aria-label="Toggle menu"
          >
            <HamburgerIcon isOpen={state.isOpen} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {state.isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-stone-200/50"
          >
            <div className="container mx-auto px-4 py-4">
              {/* Mobile Search - Only show when not logged in */}
              <SearchComponent mode="mobile" isLoggedIn={isLoggedIn} />

              <nav className="flex flex-col space-y-4">
                {MOBILE_NAV_ITEMS.map((name) => (
                  <Link
                    key={name}
                    to={`/${name.toLowerCase()}`.replace("/home", "/")}
                    className="text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out font-sans"
                  >
                    {name}
                  </Link>
                ))}

                <CategoryDropdown
                  mode="mobile"
                  mobileCategoryDropdownOpen={state.mobileCategoryDropdownOpen}
                  setMobileCategoryDropdownOpen={(open) => updateState({ mobileCategoryDropdownOpen: open })}
                  mobileExpandedCategory={state.mobileExpandedCategory}
                  handleCategoryClick={handleCategoryClick}
                  handleMobileCategoryExpand={handleMobileCategoryExpand}
                  handleSubcategoryClick={handleSubcategoryClick}
                />

                {/* Mobile Action Buttons */}
                <div className="border-t pt-4">
                  {isLoggedIn ? (
                    <>
                      {/* Mobile logged-in user actions */}
                      <div className="flex flex-col space-y-3 mb-4">
                        <button
                          onClick={navigationHandlers.notifications}
                          className="w-full text-left text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center justify-between font-sans"
                        >
                          <div className="flex items-center">
                            <NotificationIcon />
                            <span className="ml-3">Notifications</span>
                          </div>
                          <CountBadge count={counts.notification} />
                        </button>
                        
                        <button
                          onClick={navigationHandlers.wishlist}
                          className="w-full text-left text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center justify-between font-sans"
                        >
                          <div className="flex items-center">
                            <WishlistIcon />
                            <span className="ml-3">Wishlist</span>
                          </div>
                          <CountBadge count={counts.wishlist} />
                        </button>
                        
                        <button
                          onClick={navigationHandlers.cart}
                          className="w-full text-left text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center justify-between font-sans"
                        >
                          <div className="flex items-center">
                            <CartIcon />
                            <span className="ml-3">Cart</span>
                          </div>
                          <CountBadge count={counts.cart} />
                        </button>
                      </div>
                      
                      <button
                        onClick={handleLogout}
                        className="w-full text-left text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans border-t pt-3"
                      >
                        <LogoutIcon />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="w-full text-left text-sm py-2 font-light tracking-[0.1em] text-stone-600 hover:text-amber-700 transition-all duration-400 ease-out flex items-center font-sans"
                    >
                      <UserIcon />
                      Login
                    </Link>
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