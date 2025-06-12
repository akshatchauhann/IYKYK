import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Eye, Heart, ShoppingBag, Bell, CheckCircle, X } from "lucide-react";

const NotificationDropdown = ({ 
  isOpen, 
  onClose, 
  notificationCount, 
  setNotificationCount,
  onNavigate // Callback function to handle navigation
}) => {
  const dropdownRef = useRef(null);

  // Sample notifications data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "order",
      title: "Order Shipped",
      message: "Your Renaissance Masterwork print has been shipped",
      time: "2 minutes ago",
      read: false,
      icon: ShoppingBag,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 2,
      type: "wishlist",
      title: "Price Drop Alert",
      message: "Van Gogh's 'Starry Night' print is now 20% off",
      time: "1 hour ago",
      read: false,
      icon: Heart,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      id: 3,
      type: "collection",
      title: "New Collection Added",
      message: "Venetian Cartography collection is now available",
      time: "3 hours ago",
      read: true,
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 4,
      type: "order",
      title: "Order Delivered",
      message: "Your Art Nouveau poster has been delivered",
      time: "1 day ago",
      read: true,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 5,
      type: "general",
      title: "Curator's Pick",
      message: "Dr. Elena Vasquez recommends 'Madonna and Child' study",
      time: "2 days ago",
      read: true,
      icon: Bell,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
    
    // Update the notification count in parent component
    const newUnreadCount = notifications.filter(n => !n.read && n.id !== id).length;
    if (setNotificationCount) {
      setNotificationCount(newUnreadCount);
    }
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    if (setNotificationCount) {
      setNotificationCount(0);
    }
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    const deletedNotification = notifications.find(n => n.id === id);
    if (!deletedNotification.read && setNotificationCount) {
      setNotificationCount(prev => Math.max(0, prev - 1));
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    
    // Use callback to handle navigation
    if (onNavigate) {
      switch (notification.type) {
        case "order":
          onNavigate("/orders");
          break;
        case "wishlist":
          onNavigate("/wishlist");
          break;
        case "collection":
          onNavigate("/collection");
          break;
        default:
          // For general notifications, just mark as read
          break;
      }
    }
    
    onClose();
  };

  const handleViewAll = () => {
    if (onNavigate) {
      onNavigate("/notifications");
    }
    onClose();
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dropdownRef}
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.94 }}
          transition={{ 
            duration: 0.6, 
            ease: [0.23, 1, 0.32, 1]
          }}
          className="absolute top-full right-0 w-96 bg-white/95 backdrop-blur-sm shadow-2xl border border-stone-200 rounded-lg py-2 z-50 overflow-hidden max-h-96"
          style={{
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 10px 20px -5px rgba(0, 0, 0, 0.1)'
          }}
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-stone-100">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-light text-stone-800">
                Notifications
              </h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-amber-600 hover:text-amber-700 font-light tracking-wider uppercase transition-colors"
                >
                  Mark all read
                </button>
              )}
            </div>
            {unreadCount > 0 && (
              <p className="text-sm text-stone-500 mt-1">
                {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.slice(0, 5).map((notification, index) => {
                const IconComponent = notification.icon;
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.05,
                      ease: [0.23, 1, 0.32, 1]
                    }}
                    className={`group border-b border-stone-50 last:border-b-0 transition-all duration-300 ${
                      !notification.read ? 'bg-amber-50/30' : 'bg-white'
                    }`}
                  >
                    <div className="px-6 py-4">
                      <div className="flex items-start space-x-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${notification.bgColor}`}>
                          <IconComponent className={`w-4 h-4 ${notification.color}`} />
                        </div>
                        
                        <div 
                          className="flex-1 cursor-pointer"
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className={`text-sm font-light text-stone-800 mb-1 ${
                                !notification.read ? 'font-medium' : ''
                              }`}>
                                {notification.title}
                              </h4>
                              <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                                {notification.message}
                              </p>
                              <div className="flex items-center mt-2">
                                <Clock className="w-3 h-3 text-stone-400 mr-1" />
                                <span className="text-xs text-stone-500">
                                  {notification.time}
                                </span>
                                {!notification.read && (
                                  <div className="w-2 h-2 bg-amber-600 rounded-full ml-2"></div>
                                )}
                              </div>
                            </div>
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                              className="opacity-0 group-hover:opacity-100 ml-2 p-1 hover:bg-stone-100 rounded transition-all duration-200"
                            >
                              <X className="w-3 h-3 text-stone-400 hover:text-stone-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="px-6 py-8 text-center">
                <Bell className="w-8 h-8 text-stone-300 mx-auto mb-3" />
                <p className="text-sm text-stone-500 font-light">
                  No notifications yet
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-stone-100 px-6 py-3">
              <button
                onClick={handleViewAll}
                className="w-full text-center text-sm text-amber-600 hover:text-amber-700 font-light tracking-wider uppercase transition-colors py-2"
              >
                View All Notifications
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationDropdown;