import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ArrowLeft,
  Download,
  Star,
  MessageCircle,
  RefreshCw,
  Eye,
  Search,
  Filter,
  Calendar,
  CreditCard,
  Heart,
  ShoppingBag,
  Info,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Copy,
  Shield,
  Award,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState(null);

  // Mock order data
  const [orders, setOrders] = useState([
    {
      id: "ORD-2024-1001",
      date: "2024-05-25",
      status: "delivered",
      total: 7050,
      itemCount: 2,
      paymentMethod: "Credit Card ending in 4532",
      shippingAddress: {
        name: "Isabella Chen",
        street: "1234 Art District Avenue",
        city: "San Francisco",
        state: "CA",
        zip: "94102",
        country: "United States",
      },
      trackingNumber: "TRK789456123",
      deliveredDate: "2024-05-30",
      estimatedDelivery: "2024-05-30",
      carrier: "FedEx Express",
      items: [
        {
          id: 1,
          title: "Renaissance Garden",
          artist: "Maria Castellano",
          price: 2850,
          image: "/images/art-1.jpg",
          quantity: 1,
          dimensions: '24" x 32"',
          medium: "Oil on Canvas",
          category: "Paintings",
          reviewed: true,
          rating: 5,
        },
        {
          id: 2,
          title: "Venetian Cartography, 1642",
          artist: "Historical Collection",
          price: 4200,
          image: "/images/art-2.jpg",
          quantity: 1,
          dimensions: '18" x 24"',
          medium: "Hand-colored Engraving",
          category: "Antique Maps",
          reviewed: false,
        },
      ],
      timeline: [
        {
          status: "ordered",
          date: "2024-05-25",
          time: "10:30 AM",
          description: "Order placed successfully",
        },
        {
          status: "confirmed",
          date: "2024-05-25",
          time: "11:15 AM",
          description: "Payment confirmed and order processing",
        },
        {
          status: "shipped",
          date: "2024-05-27",
          time: "2:45 PM",
          description: "Package shipped via FedEx Express",
        },
        {
          status: "in_transit",
          date: "2024-05-28",
          time: "8:20 AM",
          description: "Package in transit",
        },
        {
          status: "out_for_delivery",
          date: "2024-05-30",
          time: "9:00 AM",
          description: "Out for delivery",
        },
        {
          status: "delivered",
          date: "2024-05-30",
          time: "2:15 PM",
          description: "Package delivered successfully",
        },
      ],
      invoice: "INV-2024-1001.pdf",
      refundable: false,
      returnable: true,
      returnDeadline: "2024-06-29",
    },
    {
      id: "ORD-2024-1002",
      date: "2024-05-20",
      status: "shipped",
      total: 3700,
      itemCount: 2,
      paymentMethod: "Credit Card ending in 4532",
      shippingAddress: {
        name: "Isabella Chen",
        street: "1234 Art District Avenue",
        city: "San Francisco",
        state: "CA",
        zip: "94102",
        country: "United States",
      },
      trackingNumber: "TRK456789321",
      estimatedDelivery: "2024-05-27",
      carrier: "UPS Ground",
      items: [
        {
          id: 3,
          title: "Art Nouveau Exposition",
          artist: "Jules Chéret",
          price: 1850,
          image: "/images/art-3.jpg",
          quantity: 2,
          dimensions: '20" x 30"',
          medium: "Lithograph",
          category: "Vintage Posters",
          reviewed: false,
        },
      ],
      timeline: [
        {
          status: "ordered",
          date: "2024-05-20",
          time: "3:45 PM",
          description: "Order placed successfully",
        },
        {
          status: "confirmed",
          date: "2024-05-20",
          time: "4:20 PM",
          description: "Payment confirmed and order processing",
        },
        {
          status: "shipped",
          date: "2024-05-22",
          time: "11:30 AM",
          description: "Package shipped via UPS Ground",
        },
        {
          status: "in_transit",
          date: "2024-05-23",
          time: "6:45 AM",
          description: "Package in transit",
        },
      ],
      invoice: "INV-2024-1002.pdf",
      refundable: true,
      returnable: true,
      returnDeadline: "2024-06-20",
    },
    {
      id: "ORD-2024-1003",
      date: "2024-05-15",
      status: "processing",
      total: 8500,
      itemCount: 1,
      paymentMethod: "Credit Card ending in 4532",
      shippingAddress: {
        name: "Isabella Chen",
        street: "1234 Art District Avenue",
        city: "San Francisco",
        state: "CA",
        zip: "94102",
        country: "United States",
      },
      estimatedDelivery: "2024-05-30",
      items: [
        {
          id: 4,
          title: "Marble Serenity",
          artist: "Alessandro Volpe",
          price: 8500,
          image: "/images/art-1.jpg",
          quantity: 1,
          dimensions: '12" x 8" x 16"',
          medium: "Carrara Marble",
          category: "Sculptures",
          reviewed: false,
        },
      ],
      timeline: [
        {
          status: "ordered",
          date: "2024-05-15",
          time: "2:15 PM",
          description: "Order placed successfully",
        },
        {
          status: "confirmed",
          date: "2024-05-15",
          time: "2:45 PM",
          description: "Payment confirmed",
        },
        {
          status: "processing",
          date: "2024-05-16",
          time: "9:00 AM",
          description: "Order being prepared for shipment",
        },
      ],
      invoice: "INV-2024-1003.pdf",
      refundable: true,
      returnable: true,
      returnDeadline: null,
      specialNote:
        "This sculpture requires special handling and may take additional time to prepare.",
    },
    {
      id: "ORD-2024-1004",
      date: "2024-04-10",
      status: "cancelled",
      total: 2400,
      itemCount: 1,
      paymentMethod: "Credit Card ending in 4532",
      refundAmount: 2400,
      refundDate: "2024-04-12",
      items: [
        {
          id: 5,
          title: "Abstract Expressions",
          artist: "Modern Artist",
          price: 2400,
          image: "/images/art-2.jpg",
          quantity: 1,
          dimensions: '30" x 40"',
          medium: "Acrylic on Canvas",
          category: "Paintings",
          reviewed: false,
        },
      ],
      timeline: [
        {
          status: "ordered",
          date: "2024-04-10",
          time: "1:20 PM",
          description: "Order placed successfully",
        },
        {
          status: "cancelled",
          date: "2024-04-10",
          time: "3:30 PM",
          description: "Order cancelled by customer",
        },
        {
          status: "refunded",
          date: "2024-04-12",
          time: "10:00 AM",
          description: "Refund processed to original payment method",
        },
      ],
      invoice: "INV-2024-1004.pdf",
      cancellationReason: "Customer requested cancellation",
    },
  ]);

  const statusConfig = {
    processing: { color: "amber", icon: Clock, label: "Processing" },
    shipped: { color: "blue", icon: Truck, label: "Shipped" },
    delivered: { color: "green", icon: CheckCircle, label: "Delivered" },
    cancelled: { color: "red", icon: XCircle, label: "Cancelled" },
    returned: { color: "purple", icon: RefreshCw, label: "Returned" },
  };

  const getStatusColor = (status) => {
    const config = statusConfig[status];
    return config
      ? `text-${config.color}-600 bg-${config.color}-50`
      : "text-stone-600 bg-stone-50";
  };

  const getStatusIcon = (status) => {
    const config = statusConfig[status];
    return config ? config.icon : Package;
  };

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      filterStatus === "all" || order.status === filterStatus;
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.artist.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesStatus && matchesSearch;
  });

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.date) - new Date(a.date);
      case "oldest":
        return new Date(a.date) - new Date(b.date);
      case "highest":
        return b.total - a.total;
      case "lowest":
        return a.total - b.total;
      default:
        return 0;
    }
  });

  const copyTrackingNumber = (trackingNumber) => {
    navigator.clipboard.writeText(trackingNumber);
    // You could add a toast notification here
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />

            <h1 className="font-serif text-5xl md:text-7xl font-light mb-6 text-stone-800 tracking-wide">
              Your Orders
            </h1>

            <p className="text-xl text-stone-600 font-light leading-relaxed">
              Track and manage your art collection journey
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-16">
        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-lg border border-stone-100 p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search orders, artworks, artists..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors bg-stone-50 text-stone-800 rounded-lg"
              />
            </div>

            {/* Filter Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-stone-200 hover:border-stone-300 transition-colors rounded-lg"
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
                <ChevronDown
                  className={`w-4 h-4 transform transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-stone-200 focus:border-amber-600 focus:outline-none bg-white rounded-lg"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Value</option>
                <option value="lowest">Lowest Value</option>
              </select>
            </div>
          </div>

          {/* Filter Options */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-stone-200"
              >
                <div className="flex flex-wrap gap-3">
                  {[
                    { id: "all", name: "All Orders", count: orders.length },
                    {
                      id: "processing",
                      name: "Processing",
                      count: orders.filter((o) => o.status === "processing")
                        .length,
                    },
                    {
                      id: "shipped",
                      name: "Shipped",
                      count: orders.filter((o) => o.status === "shipped")
                        .length,
                    },
                    {
                      id: "delivered",
                      name: "Delivered",
                      count: orders.filter((o) => o.status === "delivered")
                        .length,
                    },
                    {
                      id: "cancelled",
                      name: "Cancelled",
                      count: orders.filter((o) => o.status === "cancelled")
                        .length,
                    },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setFilterStatus(filter.id)}
                      className={`px-4 py-2 text-sm transition-all duration-300 rounded-lg ${
                        filterStatus === filter.id
                          ? "bg-stone-800 text-white"
                          : "bg-white border border-stone-200 hover:border-stone-300 text-stone-700"
                      }`}
                    >
                      {filter.name} ({filter.count})
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Orders List */}
        {sortedOrders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center py-20"
          >
            <Package className="w-24 h-24 text-stone-300 mx-auto mb-8" />
            <h2 className="font-serif text-3xl text-stone-800 mb-4">
              No orders found
            </h2>
            <p className="text-stone-600 mb-8 leading-relaxed">
              {searchQuery || filterStatus !== "all"
                ? "Try adjusting your search or filter criteria."
                : "Start your art collection journey today."}
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-all duration-500 group rounded-lg"
            >
              <span className="font-light tracking-wider">
                Browse Collection
              </span>
              <ArrowLeft className="w-5 h-5 rotate-180 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {sortedOrders.map((order, index) => {
              const StatusIcon = getStatusIcon(order.status);
              const isExpanded = expandedOrder === order.id;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-lg border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-500"
                >
                  {/* Order Header */}
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                      <div className="flex items-start space-x-4">
                        <div
                          className={`p-3 rounded-lg ${getStatusColor(
                            order.status
                          )}`}
                        >
                          <StatusIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-serif text-xl text-stone-800 mb-1">
                            {order.id}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-stone-600">
                            <span>
                              Ordered{" "}
                              {new Date(order.date).toLocaleDateString()}
                            </span>
                            <span>•</span>
                            <span>
                              {order.itemCount}{" "}
                              {order.itemCount === 1 ? "item" : "items"}
                            </span>
                            <span>•</span>
                            <span
                              className={`capitalize ${getStatusColor(
                                order.status
                              )} px-2 py-1 rounded-full`}
                            >
                              {statusConfig[order.status]?.label ||
                                order.status}
                            </span>
                          </div>
                          {order.trackingNumber && (
                            <div className="flex items-center space-x-2 mt-2">
                              <span className="text-sm text-stone-600">
                                Tracking:
                              </span>
                              <button
                                onClick={() =>
                                  copyTrackingNumber(order.trackingNumber)
                                }
                                className="flex items-center space-x-1 text-sm text-amber-600 hover:text-amber-700 transition-colors"
                              >
                                <span className="font-mono">
                                  {order.trackingNumber}
                                </span>
                                <Copy className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-2xl font-serif text-stone-800">
                            ${order.total.toLocaleString()}
                          </p>
                          {order.refundAmount && (
                            <p className="text-sm text-green-600">
                              Refunded ${order.refundAmount.toLocaleString()}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() =>
                            setExpandedOrder(isExpanded ? null : order.id)
                          }
                          className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-stone-600" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-stone-600" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center space-x-2 px-4 py-2 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition-colors text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>

                      {order.trackingNumber && (
                        <button className="flex items-center space-x-2 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                          <ExternalLink className="w-4 h-4" />
                          <span>Track Package</span>
                        </button>
                      )}

                      <button className="flex items-center space-x-2 px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors text-sm">
                        <Download className="w-4 h-4" />
                        <span>Download Invoice</span>
                      </button>

                      {order.status === "delivered" && order.returnable && (
                        <button className="flex items-center space-x-2 px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm">
                          <RefreshCw className="w-4 h-4" />
                          <span>Return Item</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Order Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-stone-100"
                      >
                        <div className="p-6 bg-stone-50/50">
                          {/* Order Items */}
                          <div className="mb-6">
                            <h4 className="font-medium text-stone-800 mb-4">
                              Order Items
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {order.items.map((item) => (
                                <div
                                  key={item.id}
                                  className="bg-white rounded-lg p-4 border border-stone-100"
                                >
                                  <div className="flex items-start space-x-4">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="w-16 h-16 rounded-lg object-cover"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h5 className="font-medium text-stone-800 truncate">
                                        {item.title}
                                      </h5>
                                      <p className="text-sm text-stone-600">
                                        {item.artist}
                                      </p>
                                      <p className="text-sm text-stone-500">
                                        {item.medium}
                                      </p>
                                      <div className="flex items-center justify-between mt-2">
                                        <span className="text-amber-600 font-medium">
                                          ${item.price.toLocaleString()}
                                        </span>
                                        {item.quantity > 1 && (
                                          <span className="text-sm text-stone-500">
                                            Qty: {item.quantity}
                                          </span>
                                        )}
                                      </div>
                                      {order.status === "delivered" &&
                                        !item.reviewed && (
                                          <button className="flex items-center space-x-1 mt-2 text-xs text-amber-600 hover:text-amber-700 transition-colors">
                                            <Star className="w-3 h-3" />
                                            <span>Write Review</span>
                                          </button>
                                        )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping Info */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium text-stone-800 mb-3">
                                Shipping Address
                              </h4>
                              <div className="text-sm text-stone-600 space-y-1">
                                <p className="font-medium text-stone-800">
                                  {order.shippingAddress.name}
                                </p>
                                <p>{order.shippingAddress.street}</p>
                                <p>
                                  {order.shippingAddress.city},{" "}
                                  {order.shippingAddress.state}{" "}
                                  {order.shippingAddress.zip}
                                </p>
                                <p>{order.shippingAddress.country}</p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium text-stone-800 mb-3">
                                Payment & Delivery
                              </h4>
                              <div className="text-sm text-stone-600 space-y-2">
                                <div className="flex items-center space-x-2">
                                  <CreditCard className="w-4 h-4" />
                                  <span>{order.paymentMethod}</span>
                                </div>
                                {order.carrier && (
                                  <div className="flex items-center space-x-2">
                                    <Truck className="w-4 h-4" />
                                    <span>{order.carrier}</span>
                                  </div>
                                )}
                                {order.estimatedDelivery && (
                                  <div className="flex items-center space-x-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>
                                      {order.status === "delivered"
                                        ? `Delivered ${new Date(
                                            order.deliveredDate
                                          ).toLocaleDateString()}`
                                        : `Expected ${new Date(
                                            order.estimatedDelivery
                                          ).toLocaleDateString()}`}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-stone-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-2xl text-stone-800">
                      {selectedOrder.id}
                    </h2>
                    <p className="text-stone-600">
                      Order placed on{" "}
                      {new Date(selectedOrder.date).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Order Status Timeline */}
                <div className="mb-8">
                  <h3 className="font-medium text-stone-800 mb-6">
                    Order Timeline
                  </h3>
                  <div className="space-y-4">
                    {selectedOrder.timeline.map((event, index) => {
                      const isCompleted =
                        index <= selectedOrder.timeline.length - 1;
                      return (
                        <div key={index} className="flex items-start space-x-4">
                          <div
                            className={`w-3 h-3 rounded-full mt-2 ${
                              isCompleted ? "bg-amber-600" : "bg-stone-300"
                            }`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p
                                className={`font-medium ${
                                  isCompleted
                                    ? "text-stone-800"
                                    : "text-stone-500"
                                }`}
                              >
                                {event.description}
                              </p>
                              <span className="text-sm text-stone-500">
                                {event.date} at {event.time}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-8">
                  <h3 className="font-medium text-stone-800 mb-6">
                    Order Items
                  </h3>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start space-x-6 p-6 bg-stone-50 rounded-lg"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-24 h-24 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-serif text-lg text-stone-800 mb-2">
                            {item.title}
                          </h4>
                          <p className="text-stone-600 mb-1">
                            by {item.artist}
                          </p>
                          <p className="text-sm text-stone-500 mb-2">
                            {item.medium} • {item.dimensions}
                          </p>
                          <div className="flex items-center space-x-4">
                            <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
                              {item.category}
                            </span>
                            {item.quantity > 1 && (
                              <span className="text-sm text-stone-600">
                                Quantity: {item.quantity}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-medium text-stone-800">
                            ${item.price.toLocaleString()}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-sm text-stone-600">
                              ${(item.price * item.quantity).toLocaleString()}{" "}
                              total
                            </p>
                          )}
                          {selectedOrder.status === "delivered" && (
                            <div className="mt-3 space-y-2">
                              {item.reviewed ? (
                                <div className="flex items-center space-x-1 text-sm text-green-600">
                                  <CheckCircle className="w-4 h-4" />
                                  <span>Reviewed</span>
                                </div>
                              ) : (
                                <button className="flex items-center space-x-1 text-sm text-amber-600 hover:text-amber-700 transition-colors">
                                  <Star className="w-4 h-4" />
                                  <span>Write Review</span>
                                </button>
                              )}
                              <button className="flex items-center space-x-1 text-sm text-stone-600 hover:text-stone-700 transition-colors">
                                <Heart className="w-4 h-4" />
                                <span>Buy Again</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Shipping Information */}
                  <div>
                    <h3 className="font-medium text-stone-800 mb-4">
                      Shipping Information
                    </h3>
                    <div className="bg-stone-50 rounded-lg p-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-stone-800 mb-2">
                            Delivery Address
                          </h4>
                          <div className="text-sm text-stone-600 space-y-1">
                            <p className="font-medium text-stone-800">
                              {selectedOrder.shippingAddress.name}
                            </p>
                            <p>{selectedOrder.shippingAddress.street}</p>
                            <p>
                              {selectedOrder.shippingAddress.city},{" "}
                              {selectedOrder.shippingAddress.state}{" "}
                              {selectedOrder.shippingAddress.zip}
                            </p>
                            <p>{selectedOrder.shippingAddress.country}</p>
                          </div>
                        </div>

                        {selectedOrder.carrier && (
                          <div>
                            <h4 className="font-medium text-stone-800 mb-2">
                              Shipping Method
                            </h4>
                            <div className="flex items-center space-x-2 text-sm text-stone-600">
                              <Truck className="w-4 h-4" />
                              <span>{selectedOrder.carrier}</span>
                            </div>
                          </div>
                        )}

                        {selectedOrder.trackingNumber && (
                          <div>
                            <h4 className="font-medium text-stone-800 mb-2">
                              Tracking Number
                            </h4>
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-sm text-stone-600">
                                {selectedOrder.trackingNumber}
                              </span>
                              <button
                                onClick={() =>
                                  copyTrackingNumber(
                                    selectedOrder.trackingNumber
                                  )
                                }
                                className="p-1 hover:bg-stone-200 rounded transition-colors"
                              >
                                <Copy className="w-3 h-3 text-stone-500" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Payment Information */}
                  <div>
                    <h3 className="font-medium text-stone-800 mb-4">
                      Payment Information
                    </h3>
                    <div className="bg-stone-50 rounded-lg p-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-stone-800 mb-2">
                            Payment Method
                          </h4>
                          <div className="flex items-center space-x-2 text-sm text-stone-600">
                            <CreditCard className="w-4 h-4" />
                            <span>{selectedOrder.paymentMethod}</span>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-stone-800 mb-2">
                            Order Total
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-stone-600">Subtotal</span>
                              <span className="text-stone-800">
                                ${selectedOrder.total.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-600">Shipping</span>
                              <span className="text-stone-800">FREE</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-600">Tax</span>
                              <span className="text-stone-800">Included</span>
                            </div>
                            <div className="pt-2 border-t border-stone-200">
                              <div className="flex justify-between">
                                <span className="font-medium text-stone-800">
                                  Total
                                </span>
                                <span className="font-medium text-stone-800">
                                  ${selectedOrder.total.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {selectedOrder.refundAmount && (
                          <div>
                            <h4 className="font-medium text-stone-800 mb-2">
                              Refund Information
                            </h4>
                            <div className="text-sm space-y-1">
                              <div className="flex justify-between">
                                <span className="text-stone-600">
                                  Refund Amount
                                </span>
                                <span className="text-green-600">
                                  ${selectedOrder.refundAmount.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-stone-600">
                                  Refund Date
                                </span>
                                <span className="text-stone-600">
                                  {new Date(
                                    selectedOrder.refundDate
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Special Notes */}
                {selectedOrder.specialNote && (
                  <div className="mb-8">
                    <h3 className="font-medium text-stone-800 mb-4">
                      Special Notes
                    </h3>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <Info className="w-5 h-5 text-amber-600 mt-0.5" />
                        <p className="text-sm text-amber-800">
                          {selectedOrder.specialNote}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-stone-200">
                  <button className="flex items-center space-x-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Download Invoice</span>
                  </button>

                  {selectedOrder.trackingNumber && (
                    <button className="flex items-center space-x-2 px-6 py-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      <span>Track Package</span>
                    </button>
                  )}

                  {selectedOrder.status === "delivered" &&
                    selectedOrder.returnable && (
                      <button className="flex items-center space-x-2 px-6 py-3 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
                        <RefreshCw className="w-4 h-4" />
                        <span>Return Items</span>
                      </button>
                    )}

                  {selectedOrder.status === "processing" && (
                    <button className="flex items-center space-x-2 px-6 py-3 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors">
                      <XCircle className="w-4 h-4" />
                      <span>Cancel Order</span>
                    </button>
                  )}

                  <button className="flex items-center space-x-2 px-6 py-3 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>Contact Support</span>
                  </button>

                  <button className="flex items-center space-x-2 px-6 py-3 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition-colors">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Reorder Items</span>
                  </button>
                </div>

                {/* Return Policy Notice */}
                {selectedOrder.status === "delivered" &&
                  selectedOrder.returnable && (
                    <div className="mt-6 p-4 bg-stone-50 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-stone-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-stone-800 mb-1">
                            Return Policy
                          </h4>
                          <p className="text-sm text-stone-600 leading-relaxed">
                            You have until{" "}
                            {new Date(
                              selectedOrder.returnDeadline
                            ).toLocaleDateString()}{" "}
                            to return items from this order. Items must be in
                            original condition with certificate of authenticity.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                {/* Order Guarantees */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                    <Award className="w-6 h-6 text-green-600" />
                    <div>
                      <h4 className="font-medium text-green-800 text-sm">
                        Authenticity Guaranteed
                      </h4>
                      <p className="text-xs text-green-600">
                        Certificate included
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                    <Shield className="w-6 h-6 text-blue-600" />
                    <div>
                      <h4 className="font-medium text-blue-800 text-sm">
                        Secure Shipping
                      </h4>
                      <p className="text-xs text-blue-600">
                        Fully insured delivery
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-purple-600" />
                    <div>
                      <h4 className="font-medium text-purple-800 text-sm">
                        Satisfaction Promise
                      </h4>
                      <p className="text-xs text-purple-600">
                        30-day return policy
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Orders;
