// cartService.js - Common Cart API Functions
import { useState } from 'react';

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to handle API responses
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  return await response.json();
};

// Main Cart Service
export const cartService = {
  
  // Add single item to cart
  addToCart: async (productId, quantity = 1, options = {}) => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          productId, 
          quantity,
          ...options // For additional options like size, color, title, artist, etc.
        }),
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  },

  // Add multiple items to cart (bulk add)
  bulkAddToCart: async (items) => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Items array is required and cannot be empty');
      }

      const response = await fetch(`${API_BASE_URL}/cart/bulk-add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ items }),
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error bulk adding to cart:', error);
      throw error;
    }
  },

  // Update cart item quantity
  updateCartItem: async (productId, quantity) => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error updating cart item:', error);
      throw error;
    }
  },

  // Remove item from cart
  removeFromCart: async (productId) => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart/remove/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  },

  // Get cart items
  getCart: async () => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw error;
    }
  },

  // Clear entire cart
  clearCart: async () => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart/clear`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  },

  // Apply coupon to cart
  applyCoupon: async (couponCode) => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart/coupon`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ couponCode }),
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error applying coupon:', error);
      throw error;
    }
  },

  // Get cart summary (totals, taxes, etc.)
  getCartSummary: async () => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${API_BASE_URL}/cart/summary`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      return await handleApiResponse(response);
    } catch (error) {
      console.error('Error fetching cart summary:', error);
      throw error;
    }
  }
};

// Custom hook for React components to use cart functionality
export const useCart = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCartAction = async (action, successMessage) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await action();
      
      // You can add a notification system here if you have one globally
      if (successMessage) {
        console.log(successMessage); // Replace with your notification system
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
    addToCart: (productId, quantity, options) => 
      handleCartAction(
        () => cartService.addToCart(productId, quantity, options),
        'Item added to cart successfully!'
      ),
    bulkAddToCart: (items) => 
      handleCartAction(
        () => cartService.bulkAddToCart(items),
        `${items.length} items added to cart successfully!`
      ),
    updateCartItem: (productId, quantity) => 
      handleCartAction(
        () => cartService.updateCartItem(productId, quantity),
        'Cart updated successfully!'
      ),
    removeFromCart: (productId) => 
      handleCartAction(
        () => cartService.removeFromCart(productId),
        'Item removed from cart successfully!'
      ),
    getCart: () => cartService.getCart(),
    clearCart: () => 
      handleCartAction(
        () => cartService.clearCart(),
        'Cart cleared successfully!'
      ),
    applyCoupon: (couponCode) => 
      handleCartAction(
        () => cartService.applyCoupon(couponCode),
        'Coupon applied successfully!'
      ),
    getCartSummary: () => cartService.getCartSummary(),
  };
};

// Example usage in any React component:
/*
import { useCart } from './cartService';

const ProductCard = ({ product }) => {
  const { addToCart, loading, error } = useCart();

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1, { 
        title: product.title,
        artist: product.artist,
        price: product.price,
        image: product.image
      });
      // Success notification already handled by useCart hook
    } catch (error) {
      // Error handling - error state is available in the hook
      console.error('Failed to add to cart:', error.message);
    }
  };

  return (
    <div>
      <h3>{product.name}</h3>
      <button 
        onClick={handleAddToCart} 
        disabled={loading}
      >
        {loading ? 'Adding...' : 'Add to Cart'}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
};
*/ 