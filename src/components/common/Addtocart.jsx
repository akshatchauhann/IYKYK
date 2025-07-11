// cartService.js - Common Cart API Functions
import { useState } from "react";

// API Configuration
const API_BASE_URL = "http://localhost:5000/api"; // or your deployed backend

// Helper to handle API responses
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`
    );
  }
  return await response.json();
};

// Main Cart Service
export const cartService = {
  addToCart: async (productId, quantity = 1, options = {}) => {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
      method: "POST",
      credentials: "include", // ✅ needed for cookie auth
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        quantity,
        ...options,
      }),
    });

    return await handleApiResponse(response);
  },

  bulkAddToCart: async (items) => {
    const response = await fetch(`${API_BASE_URL}/cart/bulk-add`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items }),
    });

    return await handleApiResponse(response);
  },

  updateCartItem: async (productId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/update`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId, quantity }),
    });

    return await handleApiResponse(response);
  },

  removeFromCart: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/cart/remove/${productId}`, {
      method: "DELETE",
      credentials: "include",
    });

    return await handleApiResponse(response);
  },

  getCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      credentials: "include",
    });

    return await handleApiResponse(response);
  },

  clearCart: async () => {
    const response = await fetch(`${API_BASE_URL}/cart/clear`, {
      method: "DELETE",
      credentials: "include",
    });

    return await handleApiResponse(response);
  },

  applyCoupon: async (couponCode) => {
    const response = await fetch(`${API_BASE_URL}/cart/coupon`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ couponCode }),
    });

    return await handleApiResponse(response);
  },

  getCartSummary: async () => {
    const response = await fetch(`${API_BASE_URL}/cart/summary`, {
      credentials: "include",
    });

    return await handleApiResponse(response);
  },
};

// React hook (unchanged except cookie-based now)
export const useCart = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCartAction = async (action, successMessage) => {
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
    addToCart: (productId, quantity, options) =>
      handleCartAction(
        () => cartService.addToCart(productId, quantity, options),
        "Item added to cart successfully!"
      ),
    bulkAddToCart: (items) =>
      handleCartAction(
        () => cartService.bulkAddToCart(items),
        `${items.length} items added to cart successfully!`
      ),
    updateCartItem: (productId, quantity) =>
      handleCartAction(
        () => cartService.updateCartItem(productId, quantity),
        "Cart updated successfully!"
      ),
    removeFromCart: (productId) =>
      handleCartAction(
        () => cartService.removeFromCart(productId),
        "Item removed from cart successfully!"
      ),
    getCart: () => cartService.getCart(),
    clearCart: () =>
      handleCartAction(
        () => cartService.clearCart(),
        "Cart cleared successfully!"
      ),
    applyCoupon: (couponCode) =>
      handleCartAction(
        () => cartService.applyCoupon(couponCode),
        "Coupon applied successfully!"
      ),
    getCartSummary: () => cartService.getCartSummary(),
  };
};
