/* eslint-disable no-unused-vars */
// components/SearchComponent.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { searchDatabase, popularSearches } from "./SearchData";

const SearchComponent = ({ mode = "desktop" }) => {
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);

  const navigate = useNavigate();
  const searchInputRef = useRef(null);
  const suggestionsRef = useRef(null);

  useEffect(() => {
    if (searchActive && searchInputRef.current && mode === "desktop") {
      searchInputRef.current.focus();
    }
  }, [searchActive, mode]);

  // Save search to history (using in-memory storage)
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

    // Update recent searches (simpler format)
    const updatedRecent = [
      query.trim(),
      ...recentSearches.filter((item) => item !== query.trim()),
    ].slice(0, 8);
    setRecentSearches(updatedRecent);
  };

  const handleSearchToggle = () => {
    if (mode === "desktop") {
      setSearchActive(!searchActive);
      if (!searchActive) {
        setShowSuggestions(true);
        setSelectedSuggestionIndex(-1);
      } else {
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
      }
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

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        mode === "desktop" &&
        searchActive &&
        searchInputRef.current &&
        !searchInputRef.current.contains(e.target) &&
        (!suggestionsRef.current || !suggestionsRef.current.contains(e.target))
      ) {
        setSearchActive(false);
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchActive, mode]);

  // Escape key handler
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSearchActive(false);
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // Reset search state when location changes
  const resetSearchState = () => {
    setSearchActive(false);
    setShowSuggestions(false);
    setSelectedSuggestionIndex(-1);
  };

  // Expose reset function for parent component
  useEffect(() => {
    window.resetSearchState = resetSearchState;
    return () => {
      delete window.resetSearchState;
    };
  }, []);

  if (mode === "mobile") {
    return (
      <div className="mb-4">
        <form onSubmit={handleSearchSubmit}>
          <div className="relative">
            <input
              ref={searchInputRef}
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
      </div>
    );
  }

  return (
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
                        {getSmartSuggestions().map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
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
                        ))}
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
                            onClick={() => handleRecentSearchClick(recent)}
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

      {/* Search Toggle Button - Desktop only */}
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
  );
};

export default SearchComponent;