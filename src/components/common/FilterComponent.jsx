import { API_BASE_URL } from "../../config/api";
import React, { useState, useEffect } from "react";

const FilterComponent = ({
  selectedFilter,
  onFilterChange,
  selectedSubcategory,
  onSubcategoryChange,
}) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `${API_BASE_URL}/products/categories`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        setError(err.message || "Error fetching categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return <div>Loading categories...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  // Find the selected category object to get its subcategories
  const selectedCategoryObj =
    categories.find((cat) => (cat.slug || cat.id) === selectedFilter) || null;

  const normalize = (str) => str?.toLowerCase().replace(/\s+/g, "-") || "";

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <button
          onClick={() => {
            onFilterChange("all");
            onSubcategoryChange("all");
          }}
          className={`px-4 py-2 text-sm transition-all duration-300 ${
            selectedFilter === "all"
              ? "bg-stone-800 text-white"
              : "bg-white border border-stone-200 hover:border-stone-300 text-stone-700"
          }`}
        >
          All Collections
        </button>
        {categories.map((category) => (
          <button
            key={category.id || category._id || category.slug}
            onClick={() => {
              onFilterChange(category.slug || category.id);
              onSubcategoryChange("all");
            }}
            className={`px-4 py-2 text-sm transition-all duration-300 ${
              selectedFilter === (category.slug || category.id)
                ? "bg-stone-800 text-white"
                : "bg-white border border-stone-200 hover:border-stone-300 text-stone-700"
            }`}
          >
            {category.name || category.title}
          </button>
        ))}
      </div>

      {selectedCategoryObj &&
        selectedCategoryObj.subcategories &&
        selectedCategoryObj.subcategories.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onSubcategoryChange("all")}
              className={`px-4 py-2 text-sm transition-all duration-300 ${
                selectedSubcategory === "all"
                  ? "bg-stone-800 text-white"
                  : "bg-white border border-stone-200 hover:border-stone-300 text-stone-700"
              }`}
            >
              All Subcategories
            </button>
            {selectedCategoryObj.subcategories.map((subcategory) => (
              <button
                key={subcategory}
                onClick={() => onSubcategoryChange(subcategory)}
                className={`px-4 py-2 text-sm transition-all duration-300 ${
                  normalize(selectedSubcategory) === normalize(subcategory)
                    ? "bg-stone-800 text-white"
                    : "bg-white border border-stone-200 hover:border-stone-300 text-stone-700"
                }`}
              >
                {subcategory}
              </button>
            ))}
          </div>
        )}
    </div>
  );
};

export default FilterComponent;
