import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Added
import { useRealTimeData } from "../../context/realTimeDataContext";
<<<<<<< HEAD
import { useNotifications } from "../common/NotificationContext";
=======

>>>>>>> 03ebd44a8f43a5ceaf9cf5032cf9fb8b26dce8f4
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

  removeFromCart: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/remove/${productId}`, {
      method: "DELETE",
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  getCart: async () => {
    const response = await fetch(`${API_BASE_URL}`, {
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

  clearCart: async () => {
    const response = await fetch(`${API_BASE_URL}/clear`, {
      method: "DELETE",
      credentials: "include",
    });
    return await handleApiResponse(response);
  },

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
  const navigate = useNavigate(); // ✅ Added
  const { showWarning } = useNotifications();

  const handleCartAction = async (action, successMessage, quantity = 0) => {
    setLoading(true);
    setError(null);

    try {
      const result = await action();
      if (successMessage) console.log(successMessage); // Toast optional
      if (quantity > 0) {
        setCartCount(cartCount + quantity);
      }
      return result;
    } catch (err) {
      // ✅ Handle Unauthorized
      if (
        err.message.toLowerCase().includes("unauthorized") ||
        err.message.toLowerCase().includes("no token")
      ) {
        console.warn("User not authenticated. Redirecting to login.");
        showWarning("Please log in first");
        navigate("/login");
        return;
      }

      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,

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
