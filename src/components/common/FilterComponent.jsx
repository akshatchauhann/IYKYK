import React, { useState, useEffect } from "react";

const FilterComponent = ({ selectedFilter, onFilterChange }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("http://localhost:5005/products/categories");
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

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => onFilterChange("all")}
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
          onClick={() => onFilterChange(category.slug || category.id)}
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
  );
};

export default FilterComponent;
