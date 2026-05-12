import { API_BASE_URL } from "../../config/api";
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
// components/sections/Shop.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useAnimation } from "framer-motion";

const Shop = () => {
  // State to control carousel animation
  const [isPaused, setIsPaused] = useState(false);
  const [isManualScrolling, setIsManualScrolling] = useState(false);
  const controls = useAnimation();
  const xPosition = useMotionValue(0);
  const carouselRef = useRef(null);
  const autoScrollTimeoutRef = useRef(null);

  // State for fetched shop items
  const [shopItems, setShopItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch shop items from backend (same as Shop page)
  const fetchShopItems = async () => {
    try {
      setLoading(true);
      setError(null);

      // Use the same endpoint as your Shop page
      const response = await fetch(
        `${API_BASE_URL}/products`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // For the shop section, we might want to limit the items or show featured ones
      // You can modify this logic based on your needs
      let items = Array.isArray(data) ? data : data.items || [];

      // Optional: Filter for featured items or limit the count for the section
      // items = items.filter(item => item.featured); // Show only featured items
      items = items.slice(0, 10); // Limit to 10 items for the section

      setShopItems(items);
    } catch (err) {
      console.error("Error fetching shop items:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchShopItems();
  }, []);

  // Create duplicated items for infinite loop (triple for better infinite scrolling)
  const duplicatedItems =
    shopItems.length > 0 ? [...shopItems, ...shopItems, ...shopItems] : [];

  // Calculate the distance for movement
  const itemWidth = 220 + 24; // width + gap
  const totalDistance = shopItems.length > 0 ? itemWidth * shopItems.length : 0; // Distance to move one full set

  // Constant speed for consistent animation
  const ANIMATION_SPEED = 50; // pixels per second - adjust this value to change speed
  const MANUAL_SCROLL_SENSITIVITY = 2; // Multiplier for manual scroll speed
  const AUTO_SCROLL_RESUME_DELAY = 2000; // Delay before resuming auto-scroll after manual scroll

  // Handle manual scroll - only horizontal scrolling (trackpad)
  const handleWheel = (e) => {
    if (!carouselRef.current || shopItems.length === 0) return;

    // Only respond to horizontal scroll (deltaX), ignore vertical scroll (deltaY)
    if (e.deltaX === 0) return;

    e.preventDefault();
    setIsManualScrolling(true);
    controls.stop();

    // Clear existing timeout
    if (autoScrollTimeoutRef.current) {
      clearTimeout(autoScrollTimeoutRef.current);
    }

    const currentX = xPosition.get();
    const scrollDelta = e.deltaX;
    const newX = currentX - scrollDelta * MANUAL_SCROLL_SENSITIVITY;

    // Handle infinite loop positioning
    let adjustedX = newX;
    const singleSetWidth = totalDistance;

    // If we've scrolled too far to the right (showing original items)
    if (adjustedX > 0) {
      adjustedX = adjustedX - singleSetWidth;
    }
    // If we've scrolled too far to the left (past all duplicates)
    else if (adjustedX < -singleSetWidth * 2) {
      adjustedX = adjustedX + singleSetWidth;
    }

    xPosition.set(adjustedX);

    // Resume auto-scroll after a delay
    autoScrollTimeoutRef.current = setTimeout(() => {
      setIsManualScrolling(false);
    }, AUTO_SCROLL_RESUME_DELAY);
  };

  // Handle hover events
  const handleHoverStart = () => {
    setIsPaused(true);
    controls.stop();
  };

  const handleHoverEnd = () => {
    // Clear any pending auto-scroll resume timeout
    if (autoScrollTimeoutRef.current) {
      clearTimeout(autoScrollTimeoutRef.current);
    }

    // Always resume immediately when mouse leaves, regardless of manual scrolling state
    setIsManualScrolling(false);
    setIsPaused(false);

    // Force immediate restart of animation
    setTimeout(() => {
      startAutoScroll();
    }, 0);
  };

  // Start auto-scroll animation
  const startAutoScroll = () => {
    if (shopItems.length === 0) return;

    const currentPos = xPosition.get();

    // Normalize position to ensure we're in the right range for infinite scrolling
    let normalizedPos = currentPos;
    const singleSetWidth = totalDistance;

    // Ensure we're in the middle set for smooth infinite scrolling
    if (normalizedPos > -singleSetWidth) {
      normalizedPos = normalizedPos - singleSetWidth;
      xPosition.set(normalizedPos);
    } else if (normalizedPos < -singleSetWidth * 2) {
      normalizedPos = normalizedPos + singleSetWidth;
      xPosition.set(normalizedPos);
    }

    // Calculate distance to complete one cycle
    const targetPos = normalizedPos - singleSetWidth;
    const distance = Math.abs(targetPos - normalizedPos);
    const duration = distance / ANIMATION_SPEED;

    controls.start({
      x: targetPos,
      transition: {
        duration: duration,
        ease: "linear",
        onComplete: () => {
          // Reset to start of middle set and continue infinite loop
          xPosition.set(-singleSetWidth);
          controls.start({
            x: -singleSetWidth * 2,
            transition: {
              duration: singleSetWidth / ANIMATION_SPEED,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            },
          });
        },
      },
    });
  };

  // Handle auto-scroll state changes
  useEffect(() => {
    if (!isPaused && !isManualScrolling && shopItems.length > 0) {
      startAutoScroll();
    }
  }, [isPaused, isManualScrolling, shopItems.length]);

  // Initialize animation when shop items are loaded
  useEffect(() => {
    if (shopItems.length > 0) {
      // Start from the middle set for infinite scrolling
      xPosition.set(-totalDistance);

      controls.start({
        x: -totalDistance * 2,
        transition: {
          duration: totalDistance / ANIMATION_SPEED,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        },
      });
    }
  }, [shopItems.length, totalDistance]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (autoScrollTimeoutRef.current) {
        clearTimeout(autoScrollTimeoutRef.current);
      }
    };
  }, []);

  // Loading state
  if (loading) {
    return (
      <section className="py-12 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10">
            <div className="h-px bg-amber-600 mx-auto mb-6 w-20"></div>
            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              The Shop
            </h2>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Loading our exclusive collection...
            </p>
          </div>

          {/* Loading skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-200 aspect-[4/5] mb-3 rounded-lg"></div>
                <div className="space-y-2">
                  <div className="h-5 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-12 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10">
            <div className="h-px bg-amber-600 mx-auto mb-6 w-20"></div>
            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              The Shop
            </h2>
            <p className="text-lg text-red-600 font-light max-w-2xl mx-auto leading-relaxed">
              Sorry, we couldn't load our collection at the moment.
            </p>
            <button
              onClick={fetchShopItems}
              className="mt-4 px-6 py-2 border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (shopItems.length === 0) {
    return (
      <section className="py-12 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10">
            <div className="h-px bg-amber-600 mx-auto mb-6 w-20"></div>
            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              The Shop
            </h2>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              No artworks available at the moment. Please check back later.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-amber-600 mx-auto mb-6"
          ></motion.div>

          <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
            The Shop
          </h2>

          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
            Handpicked masterpieces from our exclusive collection
          </p>
        </motion.div>

        {/* Mobile Grid (hidden on desktop) */}
        <div className="block md:hidden">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {shopItems.map((item, index) => (
              <motion.div
                key={item._id || item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group cursor-pointer"
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
              >
                <Link to={`/product/${item._id || item.id}`} className="block">
                  <div className="relative overflow-hidden aspect-[4/5] mb-3 rounded-lg shadow-lg">
                    <motion.img
                      src={
                        item.images?.[0] ||
                        item.image ||
                        "/images/placeholder.jpg"
                      }
                      alt={item.name || item.title}
                      className="w-full h-full object-cover"
                      initial={{ filter: "grayscale(100%)" }}
                      whileInView={{ filter: "grayscale(0%)" }}
                      viewport={{ once: false, amount: 0.4 }}
                      transition={{ duration: 1.2 }}
                      onError={(e) => {
                        e.target.src = "/images/placeholder.jpg";
                      }}
                    />

                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-500"></div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="absolute bottom-2 left-2 right-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <span className="inline-block border-b border-white pb-1 text-xs tracking-wider">
                        View Details →
                      </span>
                    </motion.div>
                  </div>

                  <div className="space-y-1 text-center">
                    <h3 className="font-cormorant text-base sm:text-lg text-stone-800 group-hover:text-amber-700 transition-colors duration-300 leading-tight">
                      {item.name || item.title}
                    </h3>

                    <p className="text-stone-600 font-light text-xs">
                      by {item.artist}
                    </p>

                    <p className="text-amber-700 font-medium text-sm">
                      $
                      {typeof item.price === "number"
                        ? item.price.toLocaleString()
                        : item.price}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop Carousel (hidden on mobile) */}
        <div className="hidden md:block relative overflow-hidden">
          {/* Left blur gradient - reduced from w-20 to w-8 */}
          <div className="absolute left-0 top-0 w-8 h-full bg-gradient-to-r from-white via-white/40 to-transparent z-10 pointer-events-none"></div>

          {/* Right blur gradient - reduced from w-20 to w-8 */}
          <div className="absolute right-0 top-0 w-8 h-full bg-gradient-to-l from-white via-white/40 to-transparent z-10 pointer-events-none"></div>

          <div
            ref={carouselRef}
            onWheel={handleWheel}
            className="cursor-grab active:cursor-grabbing"
          >
            <motion.div
              className="flex gap-6 py-4"
              animate={controls}
              style={{
                x: xPosition,
                width: `${duplicatedItems.length * itemWidth}px`,
              }}
            >
              {duplicatedItems.map((item, index) => (
                <motion.div
                  key={`${item._id || item.id}-${index}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: (index % shopItems.length) * 0.1,
                  }}
                  className="group cursor-pointer flex-shrink-0"
                  style={{ width: "200px" }}
                  whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.3 },
                  }}
                  onHoverStart={handleHoverStart}
                  onHoverEnd={handleHoverEnd}
                >
                  <Link
                    to={`/product/${item._id || item.id}`}
                    className="block"
                  >
                    <div className="relative overflow-hidden aspect-[4/5] mb-3 rounded-lg shadow-lg">
                      <motion.img
                        src={
                          item.images?.[0] ||
                          item.image ||
                          "/images/placeholder.jpg"
                        }
                        alt={item.name || item.title}
                        className="w-full h-full object-cover"
                        initial={{ filter: "grayscale(100%)" }}
                        whileInView={{ filter: "grayscale(0%)" }}
                        viewport={{ once: false, amount: 0.4 }}
                        transition={{ duration: 1.2 }}
                        onError={(e) => {
                          e.target.src = "/images/placeholder.jpg";
                        }}
                      />

                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-500"></div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="absolute bottom-2 left-2 right-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      >
                        <span className="inline-block border-b border-white pb-1 text-xs tracking-wider">
                          View Details →
                        </span>
                      </motion.div>
                    </div>

                    <div className="space-y-1 text-center">
                      <h3 className="font-cormorant text-lg text-stone-800 group-hover:text-amber-700 transition-colors duration-300 leading-tight">
                        {item.name || item.title}
                      </h3>

                      <p className="text-stone-600 font-light text-xs">
                        by {item.artist}
                      </p>

                      <p className="text-amber-700 font-medium text-sm">
                        $
                        {typeof item.price === "number"
                          ? item.price.toLocaleString()
                          : item.price}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Shop CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-10"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center space-x-2 px-8 py-4 border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white transition-all duration-500"
          >
            <span className="font-light tracking-wider">
              Explore All Artworks
            </span>
            <motion.span className="transform group-hover:translate-x-1 transition-transform duration-300">
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Shop;
