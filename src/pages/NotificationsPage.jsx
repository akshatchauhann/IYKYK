import { API_BASE_URL } from "../config/api";
import { useState, useEffect } from "react";
import io from "socket.io-client";
import { motion } from "framer-motion";
import {
  Clock,
  Eye,
  Heart,
  ShoppingBag,
  Bell,
  CheckCircle,
  X,
  Filter,
  Search,
  Trash2,
} from "lucide-react";

// === Socket and token setup ===
let socket;

const mapIconDetails = (type) => {
  switch (type) {
    case "order":
      return {
        icon: ShoppingBag,
        color: "text-green-600",
        bgColor: "bg-green-50",
      };
    case "wishlist":
      return { icon: Heart, color: "text-amber-600", bgColor: "bg-amber-50" };
    case "collection":
      return { icon: Eye, color: "text-blue-600", bgColor: "bg-blue-50" };
    default:
      return { icon: Bell, color: "text-purple-600", bgColor: "bg-purple-50" };
  }
};

const Notifications = () => {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNotifications, setSelectedNotifications] = useState(new Set());
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    socket = io(`${API_BASE_URL}`, {
      auth: { token },
      withCredentials: true,
    });

    // Handle welcome or push notifications
    socket.on("receive-notification", (notification) => {
      console.log("🔔 Notification received:", notification);

      const now = new Date();
      const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      const date = now.toLocaleDateString();

      const styled = {
        id: Date.now(),
        title: "Welcome Back!",
        message: notification.message,
        type: "general",
        time,
        date,
        read: false,
        ...mapIconDetails("general"),
      };

      setNotifications((prev) => [styled, ...prev]);
    });

    // Handle custom notification events
    socket.on("notification", (newNotification) => {
      const { icon, color, bgColor } = mapIconDetails(newNotification.type);
      setNotifications((prev) => [
        { ...newNotification, icon, color, bgColor },
        ...prev,
      ]);
    });

    // Load existing notifications
    socket.emit("get-initial-notifications");
    socket.on("initial-notifications", (data) => {
      const styled = data.map((n) => {
        const { icon, color, bgColor } = mapIconDetails(n.type);
        return { ...n, icon, color, bgColor };
      });
      setNotifications(styled);
    });

    // Cleanup listeners on unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  // === Notification filters ===
  const filteredNotifications = notifications.filter((n) => {
    const matchFilter =
      filter === "all" ||
      (filter === "read" && n.read) ||
      (filter === "unread" && !n.read);
    const matchSearch =
      searchQuery === "" ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  const markAllAsRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    setSelectedNotifications((prev) => {
      const updated = new Set(prev);
      updated.delete(id);
      return updated;
    });
  };

  const toggleSelection = (id) => {
    setSelectedNotifications((prev) => {
      const updated = new Set(prev);
      updated.has(id) ? updated.delete(id) : updated.add(id);
      return updated;
    });
  };

  const deleteSelected = () => {
    setNotifications((prev) =>
      prev.filter((n) => !selectedNotifications.has(n.id))
    );
    setSelectedNotifications(new Set());
  };

  const markSelectedAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) =>
        selectedNotifications.has(n.id) ? { ...n, read: true } : n
      )
    );
    setSelectedNotifications(new Set());
  };

  return (
    <main className="min-h-screen bg-stone-50 pt-20">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-serif text-stone-800 font-light mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Notifications
          </motion.h1>
          <p className="text-lg text-stone-600 font-light">
            Stay updated with your orders, wishlist items, and exclusive
            collections
          </p>
          {unreadCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-4 inline-flex items-center px-4 py-2 bg-amber-100 text-amber-800 rounded-full"
            >
              <Bell className="w-4 h-4 mr-2" />
              <span className="text-sm">{unreadCount} unread</span>
            </motion.div>
          )}
        </div>
      </section>

      {/* Controls */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notifications..."
                className="pl-10 pr-4 py-2 border rounded-lg w-64"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-stone-500" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border px-3 py-2 rounded-lg"
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3">
            {selectedNotifications.size > 0 && (
              <>
                <button
                  onClick={markSelectedAsRead}
                  className="text-sm px-4 py-2 border rounded-lg text-amber-700"
                >
                  Mark Read ({selectedNotifications.size})
                </button>
                <button
                  onClick={deleteSelected}
                  className="text-sm px-4 py-2 border border-red-300 text-red-600 rounded-lg flex items-center"
                >
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </button>
              </>
            )}
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm px-4 py-2 border rounded-lg text-stone-700"
              >
                Mark All Read
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Notification List */}
      <section className="py-10 max-w-4xl mx-auto px-4">
        {filteredNotifications.length > 0 ? (
          <div className="space-y-4">
            {filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              const isSelected = selectedNotifications.has(notification.id);
              return (
                <div
                  key={notification.id}
                  className={`p-6 bg-white rounded-lg border flex gap-4 items-start shadow-sm hover:shadow-md transition-all ${
                    !notification.read
                      ? "border-amber-200 bg-amber-50/20"
                      : "border-stone-200"
                  } ${isSelected ? "ring-2 ring-amber-300" : ""}`}
                >
                  <button
                    onClick={() => toggleSelection(notification.id)}
                    className={`w-4 h-4 mt-1 border-2 rounded flex items-center justify-center ${
                      isSelected
                        ? "bg-amber-600 border-amber-600"
                        : "border-stone-300"
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle className="w-3 h-3 text-white" />
                    )}
                  </button>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.bgColor}`}
                  >
                    <Icon className={`w-5 h-5 ${notification.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3
                        className={`text-lg font-light text-stone-800 ${
                          !notification.read ? "font-medium" : ""
                        }`}
                      >
                        {notification.title}
                      </h3>
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="text-stone-400 hover:text-stone-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-stone-600 mb-2">
                      {notification.message}
                    </p>
                    <div className="flex justify-between text-sm text-stone-500">
                      <span>
                        <Clock className="inline w-4 h-4 mr-1" />
                        {notification.time} • {notification.date}
                      </span>
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="text-amber-600 hover:text-amber-700"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-stone-500 py-12">
            <Bell className="w-10 h-10 mx-auto mb-4" />
            <p>
              No notifications{" "}
              {searchQuery || filter !== "all" ? "match your filters." : "yet."}
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Notifications;
