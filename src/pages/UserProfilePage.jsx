import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Settings,
  MapPin,
  ShoppingBag,
  Heart,
  Package,
  CreditCard,
  Bell,
  Shield,
  Eye,
  EyeOff,
  Edit3,
  Plus,
  Trash2,
  Star,
  Calendar,
  Clock,
  CheckCircle,
  Truck,
  X,
  ChevronRight,
  Camera,
  Save,
  Lock,
  Mail,
  Phone,
} from "lucide-react";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [editingProfile, setEditingProfile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [showAddAddress, setShowAddAddress] = useState(false);

  // Mock user data
  const [userData, setUserData] = useState({
    name: "Isabella Chen",
    email: "isabella.chen@email.com",
    phone: "+1 (555) 123-4567",
    avatar: "/images/avatar.jpg",
    memberSince: "March 2023",
    totalOrders: 24,
    totalSpent: 18450,
    loyaltyPoints: 2340,
  });

  // Mock addresses
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "Isabella Chen",
      street: "1234 Art District Avenue",
      city: "San Francisco",
      state: "CA",
      zip: "94102",
      country: "United States",
      isDefault: true,
    },
    {
      id: 2,
      type: "Work",
      name: "Isabella Chen",
      street: "567 Gallery Street, Suite 200",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      country: "United States",
      isDefault: false,
    },
  ]);

  // Mock cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "Renaissance Garden",
      artist: "Maria Castellano",
      price: 2850,
      image: "/images/art-1.jpg",
      quantity: 1,
      size: '24" x 32"',
    },
    {
      id: 2,
      title: "Venetian Cartography, 1642",
      artist: "Historical Collection",
      price: 4200,
      image: "/images/art-2.jpg",
      quantity: 1,
      size: '18" x 24"',
    },
  ]);

  // Mock wishlist items
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 3,
      title: "Art Nouveau Exposition",
      artist: "Jules Chéret",
      price: 1850,
      image: "/images/art-3.jpg",
      rating: 4.8,
      addedDate: "2024-05-15",
    },
    {
      id: 4,
      title: "Marble Serenity",
      artist: "Alessandro Volpe",
      price: 8500,
      image: "/images/art-1.jpg",
      rating: 4.9,
      addedDate: "2024-05-10",
    },
    {
      id: 5,
      title: "Botanical Studies III",
      artist: "Eleanor Hayes",
      price: 950,
      image: "/images/art-2.jpg",
      rating: 4.7,
      addedDate: "2024-05-08",
    },
  ]);

  // Mock orders
  const [orders, setOrders] = useState([
    {
      id: "ORD-2024-001",
      date: "2024-05-20",
      status: "delivered",
      total: 3200,
      items: [
        {
          title: "Parisian Café Culture",
          artist: "Henri Dubois",
          price: 3200,
          image: "/images/art-3.jpg",
        },
      ],
      deliveryDate: "2024-05-25",
    },
    {
      id: "ORD-2024-002",
      date: "2024-05-18",
      status: "shipped",
      total: 1850,
      items: [
        {
          title: "Art Nouveau Exposition",
          artist: "Jules Chéret",
          price: 1850,
          image: "/images/art-3.jpg",
        },
      ],
      trackingNumber: "TRK123456789",
    },
    {
      id: "ORD-2024-003",
      date: "2024-05-15",
      status: "processing",
      total: 5650,
      items: [
        {
          title: "Renaissance Garden",
          artist: "Maria Castellano",
          price: 2850,
          image: "/images/art-1.jpg",
        },
        {
          title: "Botanical Studies III",
          artist: "Eleanor Hayes",
          price: 950,
          image: "/images/art-2.jpg",
        },
      ],
    },
  ]);

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    orderUpdates: true,
    newsletter: true,
    twoFactorAuth: false,
    profileVisibility: "private",
    language: "English",
    currency: "USD",
  });

  const tabs = [
    { id: "overview", name: "Overview", icon: User },
    { id: "orders", name: "Orders", icon: Package },
    { id: "cart", name: "Cart", icon: ShoppingBag },
    { id: "wishlist", name: "Wishlist", icon: Heart },
    { id: "addresses", name: "Addresses", icon: MapPin },
    { id: "settings", name: "Settings", icon: Settings },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "text-green-600 bg-green-50";
      case "shipped":
        return "text-blue-600 bg-blue-50";
      case "processing":
        return "text-amber-600 bg-amber-50";
      case "cancelled":
        return "text-red-600 bg-red-50";
      default:
        return "text-stone-600 bg-stone-50";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "delivered":
        return CheckCircle;
      case "shipped":
        return Truck;
      case "processing":
        return Clock;
      default:
        return Package;
    }
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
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

            <h1 className="font-serif text-4xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
              My Account
            </h1>

            <p className="text-lg text-stone-600 font-light leading-relaxed">
              Manage your profile, orders, and preferences
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-stone-100 overflow-hidden">
              {/* User Summary */}
              <div className="p-6 border-b border-stone-100 bg-gradient-to-br from-amber-50/50 to-stone-50">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={userData.avatar}
                      alt={userData.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-amber-200"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-stone-800">{userData.name}</h3>
                    <p className="text-sm text-stone-600">Member since {userData.memberSince}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <nav className="py-4">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-amber-50 text-amber-700 border-r-2 border-amber-600"
                          : "text-stone-600 hover:bg-stone-50 hover:text-stone-800"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-light tracking-wide">{tab.name}</span>
                      {tab.id === "cart" && cartItems.length > 0 && (
                        <span className="ml-auto bg-amber-600 text-white text-xs px-2 py-1 rounded-full">
                          {cartItems.length}
                        </span>
                      )}
                      {tab.id === "wishlist" && wishlistItems.length > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          {wishlistItems.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg p-6 shadow-sm border border-stone-100">
                      <div className="flex items-center space-x-3">
                        <div className="p-3 bg-amber-100 rounded-lg">
                          <Package className="w-6 h-6 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-serif text-stone-800">{userData.totalOrders}</p>
                          <p className="text-sm text-stone-600">Total Orders</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm border border-stone-100">
                      <div className="flex items-center space-x-3">
                        <div className="p-3 bg-green-100 rounded-lg">
                          <CreditCard className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-serif text-stone-800">${userData.totalSpent.toLocaleString()}</p>
                          <p className="text-sm text-stone-600">Total Spent</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 shadow-sm border border-stone-100">
                      <div className="flex items-center space-x-3">
                        <div className="p-3 bg-blue-100 rounded-lg">
                          <Star className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-serif text-stone-800">{userData.loyaltyPoints.toLocaleString()}</p>
                          <p className="text-sm text-stone-600">Loyalty Points</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Profile Information */}
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-serif text-stone-800">Profile Information</h2>
                        <button
                          onClick={() => setEditingProfile(!editingProfile)}
                          className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                          <span className="text-sm">Edit</span>
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      {editingProfile ? (
                        <form className="space-y-6">
                          <div className="flex items-center space-x-6">
                            <div className="relative">
                              <img
                                src={userData.avatar}
                                alt={userData.name}
                                className="w-20 h-20 rounded-full object-cover"
                              />
                              <button className="absolute -bottom-1 -right-1 p-2 bg-amber-600 rounded-full text-white hover:bg-amber-700 transition-colors">
                                <Camera className="w-4 h-4" />
                              </button>
                            </div>
                            <div>
                              <h3 className="text-lg font-serif text-stone-800">Profile Photo</h3>
                              <p className="text-sm text-stone-600">Update your profile picture</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-stone-700 mb-2">
                                Full Name
                              </label>
                              <input
                                type="text"
                                defaultValue={userData.name}
                                className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-stone-700 mb-2">
                                Email Address
                              </label>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                                <input
                                  type="email"
                                  defaultValue={userData.email}
                                  className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-stone-700 mb-2">
                                Phone Number
                              </label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                                <input
                                  type="tel"
                                  defaultValue={userData.phone}
                                  className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-stone-700 mb-2">
                                New Password
                              </label>
                              <div className="relative">
                                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                                <input
                                  type={showPassword ? "text" : "password"}
                                  placeholder="Leave blank to keep current"
                                  className="w-full pl-10 pr-12 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="absolute right-3 top-3.5 text-stone-400 hover:text-stone-600"
                                >
                                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-4">
                            <button
                              type="submit"
                              className="flex items-center space-x-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                            >
                              <Save className="w-4 h-4" />
                              <span>Save Changes</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingProfile(false)}
                              className="px-6 py-3 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-stone-600">Full Name</p>
                              <p className="text-lg text-stone-800">{userData.name}</p>
                            </div>
                            <div>
                              <p className="text-sm text-stone-600">Email</p>
                              <p className="text-lg text-stone-800">{userData.email}</p>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-stone-600">Phone</p>
                              <p className="text-lg text-stone-800">{userData.phone}</p>
                            </div>
                            <div>
                              <p className="text-sm text-stone-600">Member Since</p>
                              <p className="text-lg text-stone-800">{userData.memberSince}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Recent Orders */}
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <h2 className="text-xl font-serif text-stone-800">Recent Orders</h2>
                    </div>
                    <div className="p-6">
                      {orders.slice(0, 3).map((order) => {
                        const StatusIcon = getStatusIcon(order.status);
                        return (
                          <div key={order.id} className="flex items-center justify-between py-4 border-b border-stone-100 last:border-b-0">
                            <div className="flex items-center space-x-4">
                              <div className={`p-2 rounded-lg ${getStatusColor(order.status)}`}>
                                <StatusIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="font-medium text-stone-800">{order.id}</p>
                                <p className="text-sm text-stone-600">{order.date}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-stone-800">${order.total.toLocaleString()}</p>
                              <p className={`text-sm capitalize ${getStatusColor(order.status)}`}>
                                {order.status}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Wishlist Tab */}
              {activeTab === "wishlist" && (
                <motion.div
                  key="wishlist"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <h2 className="text-xl font-serif text-stone-800">My Wishlist</h2>
                    </div>
                    
                    {wishlistItems.length === 0 ? (
                      <div className="p-12 text-center">
                        <Heart className="w-16 h-16 text-stone-300 mx-auto mb-4" />
                        <h3 className="text-lg font-serif text-stone-600 mb-2">Your wishlist is empty</h3>
                        <p className="text-stone-500 mb-6">Save artworks you love for later</p>
                        <button className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors">
                          Discover Art
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                        {wishlistItems.map((item) => (
                          <div key={item.id} className="group relative bg-stone-50 rounded-lg overflow-hidden">
                            <div className="relative">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <button
                                onClick={() => removeFromWishlist(item.id)}
                                className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-red-500 hover:bg-red-50 transition-colors"
                              >
                                <Heart className="w-4 h-4 fill-current" />
                              </button>
                            </div>
                            
                            <div className="p-4">
                              <div className="flex items-center mb-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < Math.floor(item.rating)
                                        ? "text-amber-400 fill-current"
                                        : "text-stone-300"
                                    }`}
                                  />
                                ))}
                                <span className="text-xs text-stone-500 ml-2">({item.rating})</span>
                              </div>
                              
                              <h3 className="font-serif text-lg text-stone-800 mb-1 line-clamp-1">{item.title}</h3>
                              <p className="text-stone-600 text-sm mb-2">{item.artist}</p>
                              <p className="text-lg font-medium text-amber-600 mb-3">${item.price.toLocaleString()}</p>
                              
                              <div className="flex space-x-2">
                                <button className="flex-1 px-3 py-2 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 transition-colors">
                                  Add to Cart
                                </button>
                                <button className="px-3 py-2 border border-stone-300 text-stone-700 text-sm rounded-lg hover:bg-stone-50 transition-colors">
                                  <Eye className="w-4 h-4" />
                                </button>
                              </div>
                              
                              <p className="text-xs text-stone-500 mt-2">
                                Added {new Date(item.addedDate).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Addresses Tab */}
              {activeTab === "addresses" && (
                <motion.div
                  key="addresses"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-serif text-stone-800">Saved Addresses</h2>
                        <button
                          onClick={() => setShowAddAddress(true)}
                          className="flex items-center space-x-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Address</span>
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {addresses.map((address) => (
                          <div key={address.id} className="relative border border-stone-200 rounded-lg p-6">
                            {address.isDefault && (
                              <div className="absolute top-4 right-4">
                                <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
                                  Default
                                </span>
                              </div>
                            )}
                            
                            <div className="mb-4">
                              <div className="flex items-center space-x-2 mb-2">
                                <MapPin className="w-5 h-5 text-amber-600" />
                                <span className="font-medium text-stone-800">{address.type}</span>
                              </div>
                              <div className="text-stone-600 space-y-1">
                                <p className="font-medium">{address.name}</p>
                                <p>{address.street}</p>
                                <p>{address.city}, {address.state} {address.zip}</p>
                                <p>{address.country}</p>
                              </div>
                            </div>
                            
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setEditingAddress(address.id)}
                                className="flex items-center space-x-1 px-3 py-2 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition-colors text-sm"
                              >
                                <Edit3 className="w-4 h-4" />
                                <span>Edit</span>
                              </button>
                              {!address.isDefault && (
                                <button className="flex items-center space-x-1 px-3 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm">
                                  <Trash2 className="w-4 h-4" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Add/Edit Address Modal */}
                  <AnimatePresence>
                    {(showAddAddress || editingAddress) && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                        onClick={() => {
                          setShowAddAddress(false);
                          setEditingAddress(null);
                        }}
                      >
                        <motion.div
                          initial={{ scale: 0.9, y: 20 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0.9, y: 20 }}
                          className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="p-6 border-b border-stone-100">
                            <div className="flex items-center justify-between">
                              <h3 className="text-xl font-serif text-stone-800">
                                {editingAddress ? "Edit Address" : "Add New Address"}
                              </h3>
                              <button
                                onClick={() => {
                                  setShowAddAddress(false);
                                  setEditingAddress(null);
                                }}
                                className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                          
                          <form className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">
                                  Address Type
                                </label>
                                <select className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                                  <option>Home</option>
                                  <option>Work</option>
                                  <option>Other</option>
                                </select>
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">
                                  Full Name
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                  placeholder="Enter full name"
                                />
                              </div>
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-stone-700 mb-2">
                                Street Address
                              </label>
                              <input
                                type="text"
                                className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                placeholder="Enter street address"
                              />
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">
                                  City
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                  placeholder="City"
                                />
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">
                                  State
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                  placeholder="State"
                                />
                              </div>
                              
                              <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">
                                  ZIP Code
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                  placeholder="ZIP"
                                />
                              </div>
                            </div>
                            
                            <div>
                              <label className="block text-sm font-medium text-stone-700 mb-2">
                                Country
                              </label>
                              <select className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
                                <option>United States</option>
                                <option>Canada</option>
                                <option>United Kingdom</option>
                                <option>Other</option>
                              </select>
                            </div>
                            
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                id="defaultAddress"
                                className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                              />
                              <label htmlFor="defaultAddress" className="ml-2 text-sm text-stone-700">
                                Set as default address
                              </label>
                            </div>
                            
                            <div className="flex space-x-4">
                              <button
                                type="submit"
                                className="flex items-center space-x-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                              >
                                <Save className="w-4 h-4" />
                                <span>Save Address</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowAddAddress(false);
                                  setEditingAddress(null);
                                }}
                                className="px-6 py-3 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </form>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* Notification Settings */}
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <div className="flex items-center space-x-3">
                        <Bell className="w-6 h-6 text-amber-600" />
                        <h2 className="text-xl font-serif text-stone-800">Notification Preferences</h2>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                      {[
                        { key: "emailNotifications", label: "Email Notifications", description: "Receive notifications via email" },
                        { key: "smsNotifications", label: "SMS Notifications", description: "Receive notifications via text message" },
                        { key: "marketingEmails", label: "Marketing Emails", description: "Receive promotional emails and offers" },
                        { key: "orderUpdates", label: "Order Updates", description: "Get notified about order status changes" },
                        { key: "newsletter", label: "Newsletter", description: "Receive our monthly art newsletter" },
                      ].map((setting) => (
                        <div key={setting.key} className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-stone-800">{setting.label}</h3>
                            <p className="text-sm text-stone-600">{setting.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings[setting.key]}
                              onChange={(e) => setSettings(prev => ({ ...prev, [setting.key]: e.target.checked }))}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security Settings */}
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <div className="flex items-center space-x-3">
                        <Shield className="w-6 h-6 text-amber-600" />
                        <h2 className="text-xl font-serif text-stone-800">Security</h2>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-stone-800">Two-Factor Authentication</h3>
                          <p className="text-sm text-stone-600">Add an extra layer of security to your account</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.twoFactorAuth}
                            onChange={(e) => setSettings(prev => ({ ...prev, twoFactorAuth: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                        </label>
                      </div>
                      
                      <div className="pt-4 border-t border-stone-100">
                        <button className="flex items-center space-x-2 px-4 py-2 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition-colors">
                          <Lock className="w-4 h-4" />
                          <span>Change Password</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Preferences */}
                  <div className="bg-white rounded-lg shadow-sm border border-stone-100">
                    <div className="p-6 border-b border-stone-100">
                      <div className="flex items-center space-x-3">
                        <Settings className="w-6 h-6 text-amber-600" />
                        <h2 className="text-xl font-serif text-stone-800">Preferences</h2>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-stone-700 mb-2">
                            Language
                          </label>
                          <select
                            value={settings.language}
                            onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                            className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                          >
                            <option>English</option>
                            <option>Spanish</option>
                            <option>French</option>
                            <option>German</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-stone-700 mb-2">
                            Currency
                          </label>
                          <select
                            value={settings.currency}
                            onChange={(e) => setSettings(prev => ({ ...prev, currency: e.target.value }))}
                            className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                          >
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                            <option value="CAD">CAD ($)</option>
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                          Profile Visibility
                        </label>
                        <select
                          value={settings.profileVisibility}
                          onChange={(e) => setSettings(prev => ({ ...prev, profileVisibility: e.target.value }))}
                          className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        >
                          <option value="private">Private</option>
                          <option value="public">Public</option>
                          <option value="friends">Friends Only</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="bg-white rounded-lg shadow-sm border border-red-200">
                    <div className="p-6 border-b border-red-200">
                      <h2 className="text-xl font-serif text-red-600">Danger Zone</h2>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-stone-800">Delete Account</h3>
                          <p className="text-sm text-stone-600">Permanently delete your account and all associated data</p>
                        </div>
                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
};

export default UserProfile;