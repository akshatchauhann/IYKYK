import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CategoryDropdown = ({
  mode = "desktop",
  categoryDropdownRef,
  categoryDropdownOpen,
  setCategoryDropdownOpen,
  expandedCategory,
  handleCategoryClick,
  handleCategoryExpand,
  handleSubcategoryClick,
  mobileCategoryDropdownOpen,
  setMobileCategoryDropdownOpen,
  mobileExpandedCategory,
  handleMobileCategoryExpand,
  selectedFilter,
  setSelectedFilter,
  selectedSubcategory,
  setSelectedSubcategory,
}) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "http://localhost:5005/products/categories"
        );
        if (!response.ok) throw new Error("Network error");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const onCategoryClick = (categorySlug) => {
    handleCategoryClick(categorySlug);
    setSelectedSubcategory("all");
    if (handleCategoryClick) {
      handleCategoryClick(categorySlug);
    }
  };

  const onSubcategoryClick = (categorySlug, subcategory) => {
    handleCategoryClick(categorySlug);
    setSelectedSubcategory(subcategory);
    if (handleSubcategoryClick) {
      handleSubcategoryClick(categorySlug, subcategory);
    }
  };

  if (mode === "mobile") {
    return (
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
              {loading ? (
                <p className="text-xs text-stone-400">Loading...</p>
              ) : (
                categories.map((category) => (
                  <div key={category.slug}>
                    <div className="flex items-center">
                      <button
                        onClick={() => onCategoryClick(category.slug)}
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
                              mobileExpandedCategory === category.slug ? 90 : 0,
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
                                  onSubcategoryClick(category.slug, subcategory)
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
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ✅ Desktop version with subcategories
  return (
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
          >
            {loading ? (
              <p className="text-sm text-stone-400 px-4 py-2">Loading...</p>
            ) : (
              categories.map((category) => (
                <motion.div
                  key={category.slug}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="border-b border-stone-50 last:border-b-0"
                >
                  <div className="flex items-center">
                    <button
                      onClick={() => onCategoryClick(category.slug)}
                      className="group flex-1 text-left px-8 py-3 hover:bg-gradient-to-r hover:from-amber-50/70 hover:to-amber-100/40 transition-all duration-500 ease-out"
                    >
                      <span className="text-sm font-extralight tracking-[0.1em] text-stone-700 group-hover:text-amber-800 transition-all duration-500 font-sans uppercase">
                        {category.name}
                      </span>
                    </button>

                    <button
                      onClick={(e) => handleCategoryExpand(category.slug, e)}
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
                          rotate: expandedCategory === category.slug ? 90 : 0,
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
                        {category.subcategories.map((subcategory, subIndex) => (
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
                              handleSubcategoryClick(category.slug, subcategory)
                            }
                            className="group w-full text-left px-12 py-2 hover:bg-gradient-to-r hover:from-amber-100/50 hover:to-amber-50/30 transition-all duration-400 ease-out"
                          >
                            <span className="text-xs font-light tracking-[0.08em] text-stone-600 group-hover:text-amber-700 transition-all duration-400 font-sans">
                              {subcategory}
                            </span>
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryDropdown;
