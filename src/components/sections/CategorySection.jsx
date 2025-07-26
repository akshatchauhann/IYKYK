import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productCounts, setProductCounts] = useState({});
  const [countsLoading, setCountsLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/products/categories"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Fetch real-time product counts for each category
  useEffect(() => {
    const fetchProductCounts = async () => {
      if (categories.length === 0) return;

      try {
        setCountsLoading(true);

        // Method 1: Batch API call (recommended)
        // If your backend supports getting all counts in one call
        const response = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/products/categories/counts"
        );

        if (response.ok) {
          const counts = await response.json();
          setProductCounts(counts);
        } else {
          // Method 2: Individual API calls for each category
          const countPromises = categories.map(async (category) => {
            try {
              const categoryId = category.id || category.slug;
              const countResponse = await fetch(
                `https://gurugramartco-156182032376.asia-south2.run.app/products/categories/${categoryId}/count`
              );

              if (countResponse.ok) {
                const countData = await countResponse.json();
                return {
                  categoryId,
                  count: countData.count || countData.total || 0,
                };
              }
              return { categoryId, count: 0 };
            } catch (err) {
              console.error(
                `Error fetching count for category ${categoryId}:`,
                err
              );
              return { categoryId, count: 0 };
            }
          });

          const results = await Promise.all(countPromises);
          const countsObj = results.reduce((acc, { categoryId, count }) => {
            acc[categoryId] = count;
            return acc;
          }, {});

          setProductCounts(countsObj);
        }
      } catch (err) {
        console.error("Error fetching product counts:", err);
        // Set default counts to avoid showing undefined
        const defaultCounts = categories.reduce((acc, category) => {
          acc[category.id || category.slug] = 0;
          return acc;
        }, {});
        setProductCounts(defaultCounts);
      } finally {
        setCountsLoading(false);
      }
    };

    fetchProductCounts();
  }, [categories]);

  // Optional: Set up real-time updates with polling or WebSocket
  useEffect(() => {
    if (categories.length === 0) return;

    // Polling approach - update counts every 30 seconds
    const interval = setInterval(async () => {
      try {
        const response = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/products/categories/counts"
        );
        if (response.ok) {
          const counts = await response.json();
          setProductCounts(counts);
        }
      } catch (err) {
        console.error("Error updating product counts:", err);
      }
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [categories]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  // Loading state
  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10 md:mb-12">
            <div className="h-px bg-gray-200 w-20 mx-auto mb-6" />
            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Explore Categories
            </h2>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Loading categories...
            </p>
          </div>

          {/* Loading skeleton */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5].map((index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-200 w-full h-48 md:h-56 mb-3 rounded-lg" />
                <div className="text-center">
                  <div className="bg-gray-200 h-4 w-20 mx-auto mb-1 rounded" />
                  <div className="bg-gray-200 h-3 w-16 mx-auto rounded" />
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
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center">
            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Explore Categories
            </h2>
            <p className="text-lg text-red-600 font-light max-w-2xl mx-auto leading-relaxed">
              Error loading categories: {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (categories.length === 0) {
    return (
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center">
            <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
              Explore Categories
            </h2>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              No categories available at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <div className="h-px bg-amber-600 mx-auto mb-6 w-20" />

          <h2 className="font-cormorant text-3xl md:text-4xl font-light mb-4 text-stone-800">
            Explore Categories
          </h2>

          <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
            Discover our curated collections across diverse artistic mediums
          </p>
        </div>

        {/* Categories Grid - Responsive layout */}
        <div
          className={`grid gap-4 md:gap-6 ${
            categories.length === 1
              ? "grid-cols-1 max-w-md mx-auto"
              : categories.length === 2
              ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
              : categories.length === 3
              ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
              : categories.length === 4
              ? "grid-cols-2 md:grid-cols-4"
              : "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
          }`}
        >
          {categories.map((category, index) => (
            <div
              key={category.id || category.slug || index}
              className="group cursor-pointer w-full"
            >
              <div
                onClick={() => {
                  navigate(`/shop?category=${category.slug || category.id}`);
                }}
                className="block w-full cursor-pointer"
              >
                <div className="relative overflow-hidden w-full h-48 md:h-56 mb-3 rounded-lg shadow-lg">
                  {/* Category Image */}
                  <img
                    src={
                      category.image ||
                      category.imageUrl ||
                      "/images/placeholder.jpg"
                    }
                    alt={category.name || category.title}
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-110 filter grayscale-20"
                    onError={(e) => {
                      e.target.src = "/images/placeholder.jpg";
                    }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />

                  {/* Category Name Overlay */}
                  <div className="absolute inset-0 flex items-end p-3 md:p-4">
                    <div className="text-white w-full">
                      <h3 className="font-cormorant text-lg md:text-xl font-light group-hover:text-amber-200 transition-colors duration-300 text-center">
                        {category.name || category.title}
                      </h3>
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-6 h-6 md:w-8 md:h-8 border border-white/50 rounded-full flex items-center justify-center backdrop-blur-sm bg-white/10">
                      <svg
                        className="w-3 h-3 md:w-4 md:h-4 text-white transform group-hover:translate-x-0.5 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Real-time Count Badge (Optional overlay display) */}
                  {category.count !== undefined && (
                    <div className="absolute top-3 left-3">
                      <div className="bg-amber-600 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                        {category.count}
                      </div>
                    </div>
                  )}
                </div>

                {/* Category Title and Real-time Count (Below Image) */}
                <div className="text-center">
                  <h4 className="font-cormorant text-base md:text-lg text-stone-800 group-hover:text-amber-700 transition-colors duration-300 mb-1">
                    {category.name || category.title}
                  </h4>
                  <p className="text-xs md:text-sm text-stone-600 font-light">
                    {category.count} item{category.count !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
