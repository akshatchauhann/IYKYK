import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Eye, Heart, ShoppingBag, Bell, CheckCircle, X, Filter, Search, Archive, Trash2 } from "lucide-react";

const Notifications = () => {
  const [filter, setFilter] = useState("all"); // all, unread, read
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNotifications, setSelectedNotifications] = useState(new Set());

  // Sample notifications data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "order",
      title: "Order Shipped",
      message: "Your Renaissance Masterwork print 'Madonna and Child Study' has been shipped via Express Delivery. Track your package with tracking number REF123456.",
      time: "2 minutes ago",
      date: "June 12, 2025",
      read: false,
      icon: ShoppingBag,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 2,
      type: "wishlist",
      title: "Price Drop Alert",
      message: "Van Gogh's 'Starry Night' limited edition print is now 20% off. Originally $450, now available for $360. Limited time offer expires in 48 hours.",
      time: "1 hour ago",
      date: "June 12, 2025",
      read: false,
      icon: Heart,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      id: 3,
      type: "collection",
      title: "New Collection Added",
      message: "Venetian Cartography collection featuring rare maritime maps from 1500-1750 is now available. Curated by Prof. Marco Benedetti.",
      time: "3 hours ago",
      date: "June 12, 2025",
      read: true,
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 4,
      type: "order",
      title: "Order Delivered",
      message: "Your Art Nouveau poster 'Moulin Rouge by Toulouse-Lautrec' has been successfully delivered to your address. We hope you enjoy your new artwork!",
      time: "1 day ago",
      date: "June 11, 2025",
      read: true,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 5,
      type: "general",
      title: "Curator's Pick",
      message: "Dr. Elena Vasquez, our Renaissance specialist, recommends the 'Madonna and Child' study from Leonardo's workshop. A rare piece showcasing the master's influence.",
      time: "2 days ago",
      date: "June 10, 2025",
      read: true,
      icon: Bell,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      id: 6,
      type: "wishlist",
      title: "Back in Stock",
      message: "Michelangelo's 'Sistine Chapel Preparatory Sketch' reproduction is back in stock. Only 5 copies remaining.",
      time: "3 days ago",
      date: "June 9, 2025",
      read: false,
      icon: Heart,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      id: 7,
      type: "collection",
      title: "Private Viewing Invitation",
      message: "You're invited to an exclusive private viewing of our new Impressionist collection. Join us on June 20th at 6 PM for an intimate evening with art.",
      time: "1 week ago",
      date: "June 5, 2025",
      read: true,
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    }
  ]);

  const filteredNotifications = notifications.filter(notification => {
    const matchesFilter = filter === "all" || 
                         (filter === "unread" && !notification.read) ||
                         (filter === "read" && notification.read);
    
    const matchesSearch = searchQuery === "" ||
                         notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    setSelectedNotifications(prev => {
      const newSelected = new Set(prev);
      newSelected.delete(id);
      return newSelected;
    });
  };

  const toggleSelection = (id) => {
    setSelectedNotifications(prev => {
      const newSelected = new Set(prev);
      if (newSelected.has(id)) {
        newSelected.delete(id);
      } else {
        newSelected.add(id);
      }
      return newSelected;
    });
  };

  const deleteSelected = () => {
    setNotifications(prev => 
      prev.filter(notification => !selectedNotifications.has(notification.id))
    );
    setSelectedNotifications(new Set());
  };

  const markSelectedAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => 
        selectedNotifications.has(notification.id)
          ? { ...notification, read: true }
          : notification
      )
    );
    setSelectedNotifications(new Set());
  };

  return (
    <main className="min-h-screen bg-stone-50 pt-20">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />

            <h1 className="font-serif text-4xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
              Notifications
            </h1>

            <p className="text-lg text-stone-600 font-light leading-relaxed">
              Stay updated with your orders, wishlist items, and exclusive collections
            </p>

            {unreadCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-6 inline-flex items-center px-4 py-2 bg-amber-100 text-amber-800 rounded-full"
              >
                <Bell className="w-4 h-4 mr-2" />
                <span className="text-sm font-light">
                  {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Controls */}
      <section className="py-8 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-64 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
              </div>

              {/* Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-stone-500" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 text-sm"
                >
                  <option value="all">All Notifications</option>
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                </select>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              {selectedNotifications.size > 0 && (
                <>
                  <button
                    onClick={markSelectedAsRead}
                    className="px-4 py-2 text-sm text-amber-700 hover:text-amber-800 border border-amber-300 hover:border-amber-400 rounded-lg transition-colors"
                  >
                    Mark Read ({selectedNotifications.size})
                  </button>
                  <button
                    onClick={deleteSelected}
                    className="px-4 py-2 text-sm text-red-600 hover:text-red-700 border border-red-300 hover:border-red-400 rounded-lg transition-colors flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete ({selectedNotifications.size})
                  </button>
                </>
              )}
              
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-4 py-2 text-sm text-stone-700 hover:text-stone-800 border border-stone-300 hover:border-stone-400 rounded-lg transition-colors"
                >
                  Mark All Read
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Notifications List */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {filteredNotifications.length > 0 ? (
            <div className="space-y-4">
              {filteredNotifications.map((notification, index) => {
                const IconComponent = notification.icon;
                const isSelected = selectedNotifications.has(notification.id);
                
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.1,
                      ease: [0.23, 1, 0.32, 1]
                    }}
                    className={`group bg-white rounded-lg shadow-sm border transition-all duration-300 hover:shadow-md ${
                      !notification.read 
                        ? 'border-amber-200 bg-gradient-to-r from-amber-50/50 to-white' 
                        : 'border-stone-200'
                    } ${
                      isSelected 
                        ? 'ring-2 ring-amber-300 border-amber-300' 
                        : ''
                    }`}
                  >
                    <div className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* Selection Checkbox */}
                        <button
                          onClick={() => toggleSelection(notification.id)}
                          className={`mt-1 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                            isSelected 
                              ? 'bg-amber-600 border-amber-600' 
                              : 'border-stone-300 hover:border-amber-400'
                          }`}
                        >
                          {isSelected && (
                            <CheckCircle className="w-3 h-3 text-white" />
                          )}
                        </button>

                        {/* Icon */}
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${notification.bgColor}`}>
                          <IconComponent className={`w-5 h-5 ${notification.color}`} />
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className={`text-lg font-light text-stone-800 ${
                              !notification.read ? 'font-medium' : ''
                            }`}>
                              {notification.title}
                            </h3>
                            
                            <div className="flex items-center space-x-2 ml-4">
                              {!notification.read && (
                                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                              )}
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-stone-100 rounded transition-all duration-200"
                              >
                                <X className="w-4 h-4 text-stone-400 hover:text-stone-600" />
                              </button>
                            </div>
                          </div>
                          
                          <p className="text-stone-600 leading-relaxed mb-4">
                            {notification.message}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-stone-500">
                              <Clock className="w-4 h-4 mr-1" />
                              <span>{notification.time}</span>
                              <span className="mx-2">•</span>
                              <span>{notification.date}</span>
                            </div>
                            
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="text-sm text-amber-600 hover:text-amber-700 font-light tracking-wider uppercase transition-colors"
                              >
                                Mark as read
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center py-16"
            >
              <Bell className="w-16 h-16 text-stone-300 mx-auto mb-6" />
              <h3 className="font-serif text-2xl font-light text-stone-600 mb-4">
                {searchQuery || filter !== "all" ? "No notifications found" : "No notifications yet"}
              </h3>
              <p className="text-stone-500 font-light max-w-md mx-auto leading-relaxed">
                {searchQuery || filter !== "all" 
                  ? "Try adjusting your search or filter criteria to find what you're looking for."
                  : "When you have new orders, wishlist updates, or collection announcements, they'll appear here."
                }
              </p>
              
              {(searchQuery || filter !== "all") && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setFilter("all");
                  }}
                  className="mt-6 px-6 py-2 text-amber-600 hover:text-amber-700 border border-amber-300 hover:border-amber-400 rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Statistics */}
      {notifications.length > 0 && (
        <section className="py-12 bg-white border-t border-stone-200">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-2"
              >
                <div className="text-3xl font-light text-stone-800">
                  {notifications.length}
                </div>
                <div className="text-sm text-stone-500 uppercase tracking-wider">
                  Total Notifications
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-2"
              >
                <div className="text-3xl font-light text-amber-600">
                  {unreadCount}
                </div>
                <div className="text-sm text-stone-500 uppercase tracking-wider">
                  Unread
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-2"
              >
                <div className="text-3xl font-light text-green-600">
                  {notifications.filter(n => n.read).length}
                </div>
                <div className="text-sm text-stone-500 uppercase tracking-wider">
                  Read
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default Notifications;