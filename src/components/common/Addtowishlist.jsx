import { API_BASE_URL } from "../../config/api";
// AddToWishlist.jsx - Hook + Wishlist API with Cookie-based Auth
import { useState } from "react";

const WISHLIST_API_BASE = `${API_BASE_URL}/wishlist`;

// ✅ Handle all fetch responses
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`
    );
  }
  return await response.json();
};

// ✅ Wishlist Service (API Layer)
export const wishlistService = {
  // Add single product to wishlist
  addToWishlist: async (productId, options = {}) => {
    const response = await fetch(`${WISHLIST_API_BASE}/add`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        ...options,
      }),
    });
    return await handleApiResponse(response);
  },

  // Remove item from wishlist
  removeFromWishlist: async (productId) => {
    const response = await fetch(`${WISHLIST_API_BASE}/remove/${productId}`, {
      method: "DELETE",
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  // Get all wishlist items
  getWishlist: async () => {
    const response = await fetch(`${WISHLIST_API_BASE}`, {
      method: "GET",
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  // Remove multiple items
  removeMultipleFromWishlist: async (productIds) => {
    const response = await fetch(`${WISHLIST_API_BASE}/remove-multiple`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productIds }),
    });
    return await handleApiResponse(response);
  },
};

export const useWishlist = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleWishlistAction = async (action, successMessage) => {
    setLoading(true);
    setError(null);

    try {
      const result = await action();
      if (successMessage) console.log(successMessage);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,

    addToWishlist: (productId, options) =>
      handleWishlistAction(
        () => wishlistService.addToWishlist(productId, options),
        "Added to wishlist"
      ),

    removeFromWishlist: (productId) =>
      handleWishlistAction(
        () => wishlistService.removeFromWishlist(productId),
        "Removed from wishlist"
      ),

    removeMultipleFromWishlist: (productIds) =>
      handleWishlistAction(
        () => wishlistService.removeMultipleFromWishlist(productIds),
        `${productIds.length} items removed from wishlist`
      ),

    getWishlist: () => wishlistService.getWishlist(),
  };
};
