// Addtocart.jsx - Hook + Cart API with Cookie-based Auth

import { useState } from "react";
import { useRealTimeData } from "../../context/realTimeDataContext";

// ✅ Backend URL
const API_BASE_URL =
  "https://gurugramartco-156182032376.asia-south2.run.app/cart";

// ✅ Helper to handle all fetch responses
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `HTTP error! status: ${response.status}`
    );
  }
  return await response.json();
};

// ✅ Cart Service with Cookie Auth (credentials: 'include')
export const cartService = {
  // Add single product to cart
  addToCart: async (productId, quantity = 1, options = {}) => {
    const response = await fetch(`${API_BASE_URL}/add`, {
      method: "POST",
      credentials: "include",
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

  // Bulk add products to cart
  bulkAddToCart: async (items) => {
    const response = await fetch(`${API_BASE_URL}/bulkadd`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items }),
    });
    return await handleApiResponse(response);
  },

  // Update item quantity
  updateCartItem: async (productId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/update`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId, quantity }),
    });
    return await handleApiResponse(response);
  },

  // Remove product from cart
  removeFromCart: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/remove/${productId}`, {
      method: "DELETE",
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  // Get cart
  getCart: async () => {
    const response = await fetch(`${API_BASE_URL}`, {
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  // Clear cart
  clearCart: async () => {
    const response = await fetch(`${API_BASE_URL}/clear`, {
      method: "DELETE",
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  // Apply coupon
  applyCoupon: async (couponCode) => {
    const response = await fetch(`${API_BASE_URL}/coupon`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ couponCode }),
    });
    return await handleApiResponse(response);
  },

  // Get cart summary
  getCartSummary: async () => {
    const response = await fetch(`${API_BASE_URL}/summary`, {
      credentials: "include",
    });
    return await handleApiResponse(response);
  },
};

// ✅ React Hook for using cart functionality
export const useCart = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { cartCount, setCartCount } = useRealTimeData();

  const handleCartAction = async (action, successMessage, quantity = 0) => {
    setLoading(true);
    setError(null);

    try {
      const result = await action();
      if (successMessage) console.log(successMessage); // You can use toast here
      if (quantity > 0) {
        setCartCount(cartCount + quantity);
      }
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

    // Core functions
    addToCart: (productId, quantity = 1, options) =>
      handleCartAction(
        () => cartService.addToCart(productId, quantity, options),
        "Item added to cart successfully!",
        quantity
      ),

    bulkAddToCart: (items) =>
      handleCartAction(
        () => cartService.bulkAddToCart(items),
        `${items.length} items added to cart!`
      ),

    updateCartItem: (productId, quantity) =>
      handleCartAction(
        () => cartService.updateCartItem(productId, quantity),
        "Cart updated successfully!"
      ),

    removeFromCart: (productId) =>
      handleCartAction(
        () => cartService.removeFromCart(productId),
        "Item removed from cart.",
        0
      ).then(() => {
        // Decrement cart count by 1 after successful removal
        setCartCount(cartCount > 0 ? cartCount - 1 : 0);
      }),

    getCart: () => cartService.getCart(),

    clearCart: () =>
      handleCartAction(() => cartService.clearCart(), "Cart cleared."),

    applyCoupon: (couponCode) =>
      handleCartAction(
        () => cartService.applyCoupon(couponCode),
        "Coupon applied!"
      ),

    getCartSummary: () => cartService.getCartSummary(),
  };
};
