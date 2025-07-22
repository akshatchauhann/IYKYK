// NotificationContext.js
import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, ShoppingBag, Heart, HeartOff, Info, AlertTriangle } from 'lucide-react';

// Create the notification context
const NotificationContext = createContext();

// Hook to use notifications
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

// Individual notification item component
const NotificationItem = ({ notification, onRemove }) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'cart':
        return <ShoppingBag className="w-5 h-5" />;
      case 'wishlist-add':
        return <Heart className="w-5 h-5 text-red-500 fill-current" />;
      case 'wishlist-remove':
        return <HeartOff className="w-5 h-5" />;
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <AlertCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'info':
        return <Info className="w-5 h-5" />;
      default:
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getStyles = () => {
    switch (notification.type) {
      case 'cart':
        return {
          bg: 'bg-gradient-to-r from-emerald-500 to-emerald-600',
          border: 'border-emerald-300',
          text: 'text-white',
          shadow: 'shadow-emerald-200/50'
        };
      case 'wishlist-add':
        return {
          bg: 'bg-gradient-to-r from-rose-500 to-pink-600',
          border: 'border-rose-300',
          text: 'text-white',
          shadow: 'shadow-rose-200/50'
        };
      case 'wishlist-remove':
        return {
          bg: 'bg-gradient-to-r from-gray-500 to-gray-600',
          border: 'border-gray-300',
          text: 'text-white',
          shadow: 'shadow-gray-200/50'
        };
      case 'success':
        return {
          bg: 'bg-gradient-to-r from-green-500 to-green-600',
          border: 'border-green-300',
          text: 'text-white',
          shadow: 'shadow-green-200/50'
        };
      case 'error':
        return {
          bg: 'bg-gradient-to-r from-red-500 to-red-600',
          border: 'border-red-300',
          text: 'text-white',
          shadow: 'shadow-red-200/50'
        };
      case 'warning':
        return {
          bg: 'bg-gradient-to-r from-orange-500 to-orange-600',
          border: 'border-orange-300',
          text: 'text-white',
          shadow: 'shadow-orange-200/50'
        };
      case 'info':
        return {
          bg: 'bg-gradient-to-r from-blue-500 to-blue-600',
          border: 'border-blue-300',
          text: 'text-white',
          shadow: 'shadow-blue-200/50'
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-gray-500 to-gray-600',
          border: 'border-gray-300',
          text: 'text-white',
          shadow: 'shadow-gray-200/50'
        };
    }
  };

  const styles = getStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.8 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 25,
        exit: { duration: 0.3, ease: "easeInOut" }
      }}
      className={`relative flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm shadow-lg ${styles.bg} ${styles.border} ${styles.text} ${styles.shadow} min-w-80 max-w-md`}
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        {getIcon()}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {notification.title && (
          <div className="font-semibold text-sm mb-1">
            {notification.title}
          </div>
        )}
        <div className="text-sm opacity-90 leading-relaxed">
          {notification.message}
        </div>
        {notification.product && (
          <div className="flex items-center gap-2 mt-2">
            {notification.product.image && (
              <img 
                src={notification.product.image} 
                alt={notification.product.name}
                className="w-8 h-8 rounded object-cover border border-white/20"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            <div className="text-xs opacity-75">
              <span className="font-medium">{notification.product.name}</span>
              {notification.product.artist && (
                <span className="ml-1">by {notification.product.artist}</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Close button */}
      <button
        onClick={() => onRemove(notification.id)}
        className="flex-shrink-0 p-1 hover:bg-white/20 rounded-full transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Progress bar */}
      <motion.div
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: notification.duration || 4, ease: "linear" }}
        className="absolute bottom-0 left-0 h-1 bg-white/30 rounded-b-xl"
      />
    </motion.div>
  );
};

// Notification container component
const NotificationContainer = ({ notifications, onRemove, position = 'top-right' }) => {
  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-20 left-4';
      case 'top-right':
        return 'top-20 right-4';
      case 'top-center':
        return 'top-20 left-1/2 transform -translate-x-1/2';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      default:
        return 'top-20 right-4';
    }
  };

  return (
    <div className={`fixed ${getPositionClasses()} z-[60] space-y-3 pointer-events-none`}>
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <div key={notification.id} className="pointer-events-auto">
            <NotificationItem 
              notification={notification} 
              onRemove={onRemove}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// Main notification provider component
export const NotificationProvider = ({ children, position = 'top-right', maxNotifications = 5 }) => {
  const [notifications, setNotifications] = useState([]);

  const showNotification = (
    message, 
    type = "success", 
    options = {}
  ) => {
    const {
      title = null,
      product = null,
      duration = 4000,
      persistent = false
    } = options;

    const id = Date.now() + Math.random();
    const notification = {
      id,
      message,
      type,
      title,
      product,
      duration: duration / 1000, // Convert to seconds for animation
      persistent
    };
    
    setNotifications(prev => {
      const newNotifications = [...prev, notification];
      // Limit the number of notifications
      if (newNotifications.length > maxNotifications) {
        return newNotifications.slice(-maxNotifications);
      }
      return newNotifications;
    });
    
    // Auto remove if not persistent
    if (!persistent) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, duration);
    }

    return id; // Return ID for manual removal if needed
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Convenience methods for different notification types
  const showSuccess = (message, options = {}) => {
    return showNotification(message, 'success', options);
  };

  const showError = (message, options = {}) => {
    return showNotification(message, 'error', options);
  };

  const showWarning = (message, options = {}) => {
    return showNotification(message, 'warning', options);
  };

  const showInfo = (message, options = {}) => {
    return showNotification(message, 'info', options);
  };

  const showCartNotification = (message, product, options = {}) => {
    return showNotification(message, 'cart', { 
      title: 'Added to Cart',
      product,
      ...options 
    });
  };

  const showWishlistAddNotification = (message, product, options = {}) => {
    return showNotification(message, 'wishlist-add', { 
      title: 'Added to Wishlist',
      product,
      ...options 
    });
  };

  const showWishlistRemoveNotification = (message, product, options = {}) => {
    return showNotification(message, 'wishlist-remove', { 
      title: 'Removed from Wishlist',
      product,
      ...options 
    });
  };

  const value = {
    notifications,
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showCartNotification,
    showWishlistAddNotification,
    showWishlistRemoveNotification,
    removeNotification,
    clearAllNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer 
        notifications={notifications} 
        onRemove={removeNotification}
        position={position}
      />
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;