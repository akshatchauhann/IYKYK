import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart3, 
  Users, 
  Package, 
  ShoppingCart, 
  Eye, 
  Edit, 
  Trash2, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Settings,
  Bell,
  LogOut,
  TrendingUp,
  Calendar,
  Star,
  MapPin,
  Clock,
  DollarSign,
  X,
  Save,
  Upload,
  Mail,
  Phone,
  Globe,
  Shield,
  Database,
  Palette,
  CreditCard,
  AlertCircle,
  CheckCircle,
  XCircle,
  Loader
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [activeSettingsTab, setActiveSettingsTab] = useState('general');

  // Optimized state with better initial data structure
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Madonna and Child Study",
      collection: "Renaissance Masterworks",
      price: 4500,
      stock: 1,
      status: "Active",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
      description: "A beautiful Renaissance study depicting Madonna and Child",
      artist: "Leonardo da Vinci (School of)",
      year: "1503",
      dimensions: "24 x 18 inches",
      medium: "Oil on canvas"
    },
    {
      id: 2,
      name: "Venetian Trade Route Map",
      collection: "Maritime Cartography",
      price: 2800,
      stock: 3,
      status: "Active",
      image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400",
      description: "Historic map showing ancient Venetian trade routes",
      artist: "Giovanni Battista Agnese",
      year: "1544",
      dimensions: "30 x 22 inches",
      medium: "Ink and watercolor on parchment"
    },
    {
      id: 3,
      name: "Moulin Rouge Poster",
      collection: "Art Nouveau Posters",
      price: 1950,
      stock: 2,
      status: "Low Stock",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      description: "Original Art Nouveau poster from the famous cabaret",
      artist: "Henri de Toulouse-Lautrec",
      year: "1892",
      dimensions: "47 x 35 inches",
      medium: "Lithograph"
    },
    {
      id: 4,
      name: "Byzantine Icon Fragment",
      collection: "Religious Art",
      price: 6200,
      stock: 1,
      status: "Active",
      image: "https://images.unsplash.com/photo-1594736797933-d0409ba2e81c?w=400",
      description: "Rare Byzantine icon fragment from the 12th century",
      artist: "Unknown Byzantine Master",
      year: "1185",
      dimensions: "16 x 12 inches",
      medium: "Tempera on wood"
    },
    {
      id: 5,
      name: "Japanese Woodblock Print",
      collection: "Ukiyo-e Prints",
      price: 1200,
      stock: 5,
      status: "Active",
      image: "https://images.unsplash.com/photo-1628155930542-3c7335c809fd?w=400",
      description: "Traditional Japanese woodblock print from the Edo period",
      artist: "Katsushika Hokusai",
      year: "1831",
      dimensions: "15 x 10 inches",
      medium: "Woodblock print"
    }
  ]);

  const [orders, setOrders] = useState([
    {
      id: "KAL-001",
      customer: "Elena Vasquez",
      email: "elena@email.com",
      product: "Renaissance Masterworks Collection",
      amount: 2450,
      status: "Completed",
      date: "2024-03-15",
      address: "123 Art Street, Florence, Italy",
      phone: "+39 055 123456"
    },
    {
      id: "KAL-002",
      customer: "Marco Benedetti",
      email: "marco@email.com",
      product: "Venetian Cartography Set",
      amount: 1890,
      status: "Processing",
      date: "2024-03-14",
      address: "456 Canal View, Venice, Italy",
      phone: "+39 041 789012"
    },
    {
      id: "KAL-003",
      customer: "Sophie Dubois",
      email: "sophie@email.com",
      product: "Art Nouveau Poster Collection",
      amount: 3200,
      status: "Shipped",
      date: "2024-03-13",
      address: "789 Rue de l'Art, Paris, France",
      phone: "+33 1 23456789"
    },
    {
      id: "KAL-004",
      customer: "James Morrison",
      email: "james@email.com",
      product: "Antique Map Bundle",
      amount: 1650,
      status: "Pending",
      date: "2024-03-12",
      address: "321 Heritage Lane, London, UK",
      phone: "+44 20 7123 4567"
    },
    {
      id: "KAL-005",
      customer: "Maria Rodriguez",
      email: "maria@email.com",
      product: "Byzantine Icon Fragment",
      amount: 6200,
      status: "Processing",
      date: "2024-03-11",
      address: "567 Museum District, Madrid, Spain",
      phone: "+34 91 123 4567"
    },
    {
      id: "KAL-006",
      customer: "Hiroshi Tanaka",
      email: "hiroshi@email.com",
      product: "Japanese Woodblock Print",
      amount: 1200,
      status: "Completed",
      date: "2024-03-10",
      address: "890 Traditional Arts Quarter, Tokyo, Japan",
      phone: "+81 3 1234 5678"
    }
  ]);

  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Elena Vasquez",
      email: "elena@email.com",
      phone: "+39 055 123456",
      location: "Florence, Italy",
      totalOrders: 12,
      totalSpent: 15420,
      joinDate: "2023-01-15",
      status: "VIP"
    },
    {
      id: 2,
      name: "Marco Benedetti",
      email: "marco@email.com",
      phone: "+39 041 789012",
      location: "Venice, Italy",
      totalOrders: 8,
      totalSpent: 9340,
      joinDate: "2023-03-22",
      status: "Premium"
    },
    {
      id: 3,
      name: "Sophie Dubois",
      email: "sophie@email.com",
      phone: "+33 1 23456789",
      location: "Paris, France",
      totalOrders: 15,
      totalSpent: 22100,
      joinDate: "2022-11-08",
      status: "VIP"
    },
    {
      id: 4,
      name: "James Morrison",
      email: "james@email.com",
      phone: "+44 20 7123 4567",
      location: "London, UK",
      totalOrders: 6,
      totalSpent: 7850,
      joinDate: "2023-07-12",
      status: "Regular"
    },
    {
      id: 5,
      name: "Maria Rodriguez",
      email: "maria@email.com",
      phone: "+34 91 123 4567",
      location: "Madrid, Spain",
      totalOrders: 9,
      totalSpent: 13200,
      joinDate: "2023-02-28",
      status: "Premium"
    },
    {
      id: 6,
      name: "Hiroshi Tanaka",
      email: "hiroshi@email.com",
      phone: "+81 3 1234 5678",
      location: "Tokyo, Japan",
      totalOrders: 14,
      totalSpent: 18900,
      joinDate: "2022-12-05",
      status: "VIP"
    }
  ]);

  const [settings, setSettings] = useState({
    general: {
      siteName: "Kalaswati Art Gallery",
      siteDescription: "Premier destination for fine art and antiques",
      adminEmail: "admin@kalaswati.com",
      supportEmail: "support@kalaswati.com",
      phone: "+1 555 ART GALLERY",
      address: "123 Art District, Culture City, CC 12345"
    },
    payment: {
      acceptCreditCards: true,
      acceptPayPal: true,
      acceptBankTransfer: true,
      currency: "USD",
      taxRate: 8.5,
      shippingCost: 25
    },
    notifications: {
      emailNewOrders: true,
      emailLowStock: true,
      emailCustomerMessages: true,
      smsOrderUpdates: false,
      pushNotifications: true
    },
    security: {
      requireTwoFactor: true,
      sessionTimeout: 60,
      maxLoginAttempts: 5,
      passwordExpiry: 90
    }
  });

  // Memoized calculations for better performance
  const stats = useMemo(() => [
    {
      title: "Total Revenue",
      value: `$${orders.reduce((sum, order) => sum + order.amount, 0).toLocaleString()}`,
      change: "+12.5%",
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      title: "Total Orders",
      value: orders.length.toString(),
      change: "+8.2%",
      icon: ShoppingCart,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Active Users",
      value: customers.length.toString(),
      change: "+15.3%",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Products",
      value: products.length.toString(),
      change: "+5.1%",
      icon: Package,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    }
  ], [orders, customers, products]);

  const menuItems = useMemo(() => [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "products", label: "Products", icon: Package },
    { id: "customers", label: "Customers", icon: Users },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "settings", label: "Settings", icon: Settings }
  ], []);

  // Optimized filtered products with useMemo
  const filteredProducts = useMemo(() => {
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.collection.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.artist.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // Optimized notification function with useCallback
  const addNotification = useCallback((message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  }, []);

  // Product management functions with useCallback for optimization
  const handleAddProduct = useCallback((productData) => {
    const newProduct = {
      ...productData,
      id: Math.max(...products.map(p => p.id), 0) + 1,
      status: 'Active'
    };
    setProducts(prev => [...prev, newProduct]);
    setShowAddProductModal(false);
    addNotification('Product added successfully!');
  }, [products, addNotification]);

  const handleEditProduct = useCallback((product) => {
    setEditingItem(product);
    setShowEditModal(true);
  }, []);

  const handleUpdateProduct = useCallback((updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setShowEditModal(false);
    setEditingItem(null);
    addNotification('Product updated successfully!');
  }, [addNotification]);

  const handleDeleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addNotification('Product deleted successfully!', 'error');
  }, [addNotification]);

  // Order management functions
  const handleUpdateOrderStatus = useCallback((orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    addNotification(`Order ${orderId} status updated to ${newStatus}`);
  }, [addNotification]);

  // Customer management functions
  const handleDeleteCustomer = useCallback((id) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    addNotification('Customer removed successfully!', 'error');
  }, [addNotification]);

  // Settings update function
  const updateSettings = useCallback((section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
    addNotification('Settings updated successfully!');
  }, [addNotification]);

  // Modal Components
  const AddProductModal = React.memo(() => {
    const [formData, setFormData] = useState({
      name: '',
      collection: '',
      price: '',
      stock: '',
      description: '',
      artist: '',
      year: '',
      dimensions: '',
      medium: '',
      image: ''
    });

    const handleSubmit = useCallback((e) => {
      e.preventDefault();
      handleAddProduct({
        ...formData,
        price: parseFloat(formData.price) || 0,
        stock: parseInt(formData.stock) || 0
      });
      setFormData({
        name: '',
        collection: '',
        price: '',
        stock: '',
        description: '',
        artist: '',
        year: '',
        dimensions: '',
        medium: '',
        image: ''
      });
    }, [formData, handleAddProduct]);

    const handleInputChange = useCallback((field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    }, []);

    return (
      <AnimatePresence>
        {showAddProductModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={(e) => e.target === e.currentTarget && setShowAddProductModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-cormorant text-2xl font-light text-stone-800">Add New Product</h3>
                <button
                  onClick={() => setShowAddProductModal(false)}
                  className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Collection *</label>
                    <input
                      type="text"
                      required
                      value={formData.collection}
                      onChange={(e) => handleInputChange('collection', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Price ($) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Stock *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.stock}
                      onChange={(e) => handleInputChange('stock', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Artist</label>
                    <input
                      type="text"
                      value={formData.artist}
                      onChange={(e) => handleInputChange('artist', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Year</label>
                    <input
                      type="text"
                      value={formData.year}
                      onChange={(e) => handleInputChange('year', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Dimensions</label>
                    <input
                      type="text"
                      value={formData.dimensions}
                      onChange={(e) => handleInputChange('dimensions', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Medium</label>
                    <input
                      type="text"
                      value={formData.medium}
                      onChange={(e) => handleInputChange('medium', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Image URL</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => handleInputChange('image', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors resize-vertical"
                  />
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddProductModal(false)}
                    className="px-4 py-2 text-stone-600 hover:text-stone-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Add Product
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  });

  // Edit Product Modal
  const EditProductModal = React.memo(() => {
    const [formData, setFormData] = useState(editingItem || {});

    useEffect(() => {
      if (editingItem) {
        setFormData(editingItem);
      }
    }, [editingItem]);

    const handleSubmit = useCallback((e) => {
      e.preventDefault();
      handleUpdateProduct({
        ...formData,
        price: parseFloat(formData.price) || 0,
        stock: parseInt(formData.stock) || 0
      });
    }, [formData, handleUpdateProduct]);

    const handleInputChange = useCallback((field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    }, []);

    return (
      <AnimatePresence>
        {showEditModal && editingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={(e) => e.target === e.currentTarget && setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-cormorant text-2xl font-light text-stone-800">Edit Product</h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Collection *</label>
                    <input
                      type="text"
                      required
                      value={formData.collection || ''}
                      onChange={(e) => handleInputChange('collection', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Price ($) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.price || ''}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Stock *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.stock || ''}
                      onChange={(e) => handleInputChange('stock', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Artist</label>
                    <input
                      type="text"
                      value={formData.artist || ''}
                      onChange={(e) => handleInputChange('artist', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Status</label>
                    <select
                      value={formData.status || 'Active'}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    >
                      <option value="Active">Active</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                      <option value="Discontinued">Discontinued</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Image URL</label>
                  <input
                    type="url"
                    value={formData.image || ''}
                    onChange={(e) => handleInputChange('image', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors resize-vertical"
                  />
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 text-stone-600 hover:text-stone-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Update Product
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  });

  // Notification Component
  const NotificationToast = React.memo(() => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg ${
              notification.type === 'success' 
                ? 'bg-emerald-500 text-white' 
                : notification.type === 'error'
                ? 'bg-red-500 text-white'
                : 'bg-blue-500 text-white'
            }`}
          >
            {notification.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {notification.type === 'error' && <XCircle className="w-5 h-5" />}
            {notification.type === 'info' && <AlertCircle className="w-5 h-5" />}
            <span>{notification.message}</span>
            <button
              onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
              className="ml-2 hover:bg-white hover:bg-opacity-20 rounded p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  ));

  const renderOverview = useCallback(() => (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-stone-600 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-stone-800">{stat.value}</p>
                <p className={`text-sm ${stat.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-cormorant text-2xl font-light text-stone-800">Recent Orders</h3>
            <button 
              onClick={() => setActiveTab('orders')}
              className="text-amber-600 hover:text-amber-700 text-sm font-medium transition-colors"
            >
              View All →
            </button>
          </div>
          
          <div className="space-y-4">
            {orders.slice(0, 4).map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-stone-800">{order.id}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                      order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-stone-600">{order.customer}</p>
                  <p className="text-xs text-stone-500">{order.product}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-stone-800">${order.amount.toLocaleString()}</p>
                  <p className="text-xs text-stone-500">{order.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
        >
          <h3 className="font-cormorant text-2xl font-light text-stone-800 mb-6">Quick Actions</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAddProductModal(true)}
              className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg hover:from-amber-100 hover:to-amber-200 transition-all duration-300 group"
            >
              <Plus className="w-6 h-6 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">Add Product</p>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('customers')}
              className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-300 group"
            >
              <Users className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">Manage Users</p>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('analytics')}
              className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 group"
            >
              <BarChart3 className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">View Reports</p>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab('settings')}
              className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all duration-300 group"
            >
              <Settings className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">Settings</p>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  ), [stats, orders, setActiveTab, setShowAddProductModal]);

  const renderProducts = useCallback(() => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-cormorant text-3xl font-light text-stone-800">Products</h2>
          <p className="text-stone-600 mt-1">Manage your art collection inventory</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAddProductModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </motion.button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
          />
        </div>
        <button 
          onClick={() => addNotification('Filter feature coming soon!', 'info')}
          className="flex items-center gap-2 px-4 py-3 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
        >
          <Filter className="w-5 h-5" />
          Filters
        </button>
        <button 
          onClick={() => addNotification('Export feature coming soon!', 'info')}
          className="flex items-center gap-2 px-4 py-3 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
        >
          <Download className="w-5 h-5" />
          Export
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Product</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Collection</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Price</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Stock</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Status</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="border-b border-stone-100 hover:bg-stone-50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400';
                        }}
                      />
                      <div>
                        <p className="font-medium text-stone-800">{product.name}</p>
                        <p className="text-sm text-stone-500">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-stone-600">{product.collection}</td>
                  <td className="py-4 px-6 font-semibold text-stone-800">${product.price.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-block w-8 h-8 rounded-full text-center leading-8 text-sm font-medium ${
                      product.stock > 2 ? 'bg-emerald-100 text-emerald-700' :
                      product.stock > 0 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                      product.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => addNotification(`Viewing ${product.name}`, 'info')}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Product"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleEditProduct(product)}
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        title="Edit Product"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
                            handleDeleteProduct(product.id);
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-stone-300 mx-auto mb-4" />
              <p className="text-stone-500 text-lg">No products found</p>
              <p className="text-stone-400">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  ), [filteredProducts, searchTerm, setSearchTerm, setShowAddProductModal, handleEditProduct, handleDeleteProduct, addNotification]);

  const renderOrders = useCallback(() => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-cormorant text-3xl font-light text-stone-800">Orders</h2>
          <p className="text-stone-600 mt-1">Manage customer orders and transactions</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => addNotification('Filter feature coming soon!', 'info')}
            className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
          >
            <Filter className="w-5 h-5" />
            Filter
          </button>
          <button 
            onClick={() => addNotification('Export feature coming soon!', 'info')}
            className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Order ID</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Customer</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Product</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Amount</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Status</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Date</th>
                <th className="text-left py-4 px-6 font-medium text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="border-b border-stone-100 hover:bg-stone-50 transition-colors"
                >
                  <td className="py-4 px-6 font-medium text-stone-800">{order.id}</td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-stone-800">{order.customer}</p>
                      <p className="text-sm text-stone-500">{order.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-stone-600">{order.product}</td>
                  <td className="py-4 px-6 font-semibold text-stone-800">${order.amount.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border-0 focus:outline-none cursor-pointer ${
                        order.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td className="py-4 px-6 text-stone-600">{order.date}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => addNotification(`Viewing order ${order.id}`, 'info')}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Order"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => addNotification(`Editing order ${order.id}`, 'info')}
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        title="Edit Order"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  ), [orders, handleUpdateOrderStatus, addNotification]);

  const renderCustomers = useCallback(() => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-cormorant text-3xl font-light text-stone-800">Customers</h2>
          <p className="text-stone-600 mt-1">Manage customer relationships and data</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => addNotification('Add customer feature coming soon!', 'info')}
            className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Customer
          </button>
          <button 
            onClick={() => addNotification('Export feature coming soon!', 'info')}
            className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customers.map((customer, index) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center">
                  <span className="text-lg font-medium text-stone-600">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-stone-800">{customer.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    customer.status === 'VIP' ? 'bg-purple-100 text-purple-700' :
                    customer.status === 'Premium' ? 'bg-amber-100 text-amber-700' :
                    'bg-stone-100 text-stone-700'
                  }`}>
                    {customer.status}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => {
                  if (window.confirm(`Are you sure you want to remove ${customer.name}?`)) {
                    handleDeleteCustomer(customer.id);
                  }
                }}
                className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Remove Customer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-stone-600">
                <Mail className="w-4 h-4" />
                {customer.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-600">
                <Phone className="w-4 h-4" />
                {customer.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-600">
                <MapPin className="w-4 h-4" />
                {customer.location}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-stone-100">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-stone-800">{customer.totalOrders}</p>
                  <p className="text-xs text-stone-500">Orders</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-stone-800">${customer.totalSpent.toLocaleString()}</p>
                  <p className="text-xs text-stone-500">Spent</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button 
                onClick={() => addNotification(`Viewing details for ${customer.name}`, 'info')}
                className="flex-1 px-3 py-2 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View Details
              </button>
              <button 
                onClick={() => addNotification(`Contacting ${customer.name}`, 'info')}
                className="flex-1 px-3 py-2 text-sm text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-colors"
              >
                Contact
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  ), [customers, handleDeleteCustomer, addNotification]);

  const analyticsData = useMemo(() => ({
    revenue: {
      thisMonth: orders.reduce((sum, order) => sum + order.amount, 0),
      lastMonth: 13750,
      growth: 12.1
    },
    orders: {
      thisMonth: orders.length,
      lastMonth: 39,
      growth: 20.5
    },
    customers: {
      new: 12,
      returning: 28,
      retention: 70
    }
  }), [orders]);

  const renderAnalytics = useCallback(() => {

    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-cormorant text-3xl font-light text-stone-800">Analytics</h2>
          <p className="text-stone-600 mt-1">Business insights and performance metrics</p>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-stone-800">Revenue Trend</h3>
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-stone-800">${analyticsData.revenue.thisMonth.toLocaleString()}</p>
              <p className="text-sm text-emerald-600">+{analyticsData.revenue.growth}% from last month</p>
              <div className="w-full bg-stone-200 rounded-full h-2">
                <div 
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(analyticsData.revenue.growth / 20) * 100}%` }}
                ></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-stone-800">Order Growth</h3>
              <ShoppingCart className="w-6 h-6 text-blue-600" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-stone-800">{analyticsData.orders.thisMonth}</p>
              <p className="text-sm text-blue-600">+{analyticsData.orders.growth}% from last month</p>
              <div className="w-full bg-stone-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(analyticsData.orders.growth / 25) * 100}%` }}
                ></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-stone-800">Customer Retention</h3>
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-stone-800">{analyticsData.customers.retention}%</p>
              <p className="text-sm text-purple-600">Returning customers</p>
              <div className="w-full bg-stone-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${analyticsData.customers.retention}%` }}
                ></div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
          >
            <h3 className="font-cormorant text-xl font-light text-stone-800 mb-4">Top Products</h3>
            <div className="space-y-4">
              {products.slice(0, 5).map((product, index) => (
                <div key={product.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-8 h-8 rounded object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400';
                      }}
                    />
                    <span className="text-sm font-medium text-stone-800">{product.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-stone-800">${product.price.toLocaleString()}</p>
                    <p className="text-xs text-stone-500">{Math.floor(Math.random() * 20 + 5)} sold</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-stone-100"
          >
            <h3 className="font-cormorant text-xl font-light text-stone-800 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-stone-800">Order {orders[0]?.id} completed</p>
                  <p className="text-xs text-stone-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Plus className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-stone-800">New customer registered</p>
                  <p className="text-xs text-stone-500">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg">
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-stone-800">Product added to inventory</p>
                  <p className="text-xs text-stone-500">6 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-stone-800">Sales target achieved</p>
                  <p className="text-xs text-stone-500">1 day ago</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-100">
          <h3 className="font-cormorant text-xl font-light text-stone-800 mb-6">Performance Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-8 h-8 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold text-stone-800">98.5%</p>
              <p className="text-sm text-stone-500">Customer Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-stone-800">2.3 days</p>
              <p className="text-sm text-stone-500">Avg. Processing Time</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-8 h-8 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-stone-800">4.8/5</p>
              <p className="text-sm text-stone-500">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Package className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-stone-800">95%</p>
              <p className="text-sm text-stone-500">Order Fulfillment</p>
            </div>
          </div>
        </div>
      </div>
    );
  }, [orders, products, analyticsData]);

  const renderSettings = useCallback(() => {
    const settingsMenuItems = [
      { id: 'general', label: 'General', icon: Settings },
      { id: 'payment', label: 'Payment', icon: CreditCard },
      { id: 'notifications', label: 'Notifications', icon: Bell },
      { id: 'security', label: 'Security', icon: Shield }
    ];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-cormorant text-3xl font-light text-stone-800">Settings</h2>
          <p className="text-stone-600 mt-1">Configure your application preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Settings Navigation */}
          <div className="lg:w-1/4">
            <nav className="bg-white rounded-xl p-4 shadow-lg border border-stone-100">
              <ul className="space-y-2">
                {settingsMenuItems.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveSettingsTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeSettingsTab === item.id
                          ? 'bg-amber-50 text-amber-700'
                          : 'text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Settings Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-100">
              {activeSettingsTab === 'general' && (
                <div className="space-y-6">
                  <h3 className="font-cormorant text-xl font-light text-stone-800">General Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Site Name</label>
                      <input
                        type="text"
                        value={settings.general.siteName}
                        onChange={(e) => updateSettings('general', 'siteName', e.target.value)}
                        className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Admin Email</label>
                      <input
                        type="email"
                        value={settings.general.adminEmail}
                        onChange={(e) => updateSettings('general', 'adminEmail', e.target.value)}
                        className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Support Email</label>
                      <input
                        type="email"
                        value={settings.general.supportEmail}
                        onChange={(e) => updateSettings('general', 'supportEmail', e.target.value)}
                        className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={settings.general.phone}
                        onChange={(e) => updateSettings('general', 'phone', e.target.value)}
                        className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Site Description</label>
                    <textarea
                      rows={3}
                      value={settings.general.siteDescription}
                      onChange={(e) => updateSettings('general', 'siteDescription', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors resize-vertical"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Address</label>
                    <input
                      type="text"
                      value={settings.general.address}
                      onChange={(e) => updateSettings('general', 'address', e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {activeSettingsTab === 'payment' && (
                <div className="space-y-6">
                  <h3 className="font-cormorant text-xl font-light text-stone-800">Payment Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.payment.acceptCreditCards}
                          onChange={(e) => updateSettings('payment', 'acceptCreditCards', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Accept Credit Cards</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.payment.acceptPayPal}
                          onChange={(e) => updateSettings('payment', 'acceptPayPal', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Accept PayPal</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.payment.acceptBankTransfer}
                          onChange={(e) => updateSettings('payment', 'acceptBankTransfer', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Accept Bank Transfer</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Currency</label>
                        <select
                          value={settings.payment.currency}
                          onChange={(e) => updateSettings('payment', 'currency', e.target.value)}
                          className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                        >
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                          <option value="GBP">GBP</option>
                          <option value="JPY">JPY</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Tax Rate (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          value={settings.payment.taxRate}
                          onChange={(e) => updateSettings('payment', 'taxRate', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Shipping Cost ($)</label>
                        <input
                          type="number"
                          min="0"
                          value={settings.payment.shippingCost}
                          onChange={(e) => updateSettings('payment', 'shippingCost', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSettingsTab === 'notifications' && (
                <div className="space-y-6">
                  <h3 className="font-cormorant text-xl font-light text-stone-800">Notification Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.notifications.emailNewOrders}
                          onChange={(e) => updateSettings('notifications', 'emailNewOrders', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Email notifications for new orders</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.notifications.emailLowStock}
                          onChange={(e) => updateSettings('notifications', 'emailLowStock', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Email notifications for low stock</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.notifications.emailCustomerMessages}
                          onChange={(e) => updateSettings('notifications', 'emailCustomerMessages', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Email notifications for customer messages</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.notifications.smsOrderUpdates}
                          onChange={(e) => updateSettings('notifications', 'smsOrderUpdates', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">SMS notifications for order updates</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.notifications.pushNotifications}
                          onChange={(e) => updateSettings('notifications', 'pushNotifications', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Push notifications</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeSettingsTab === 'security' && (
                <div className="space-y-6">
                  <h3 className="font-cormorant text-xl font-light text-stone-800">Security Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={settings.security.requireTwoFactor}
                          onChange={(e) => updateSettings('security', 'requireTwoFactor', e.target.checked)}
                          className="w-4 h-4 text-amber-600 border-stone-300 rounded focus:ring-amber-500"
                        />
                        <span className="text-stone-700">Require two-factor authentication</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Session Timeout (minutes)</label>
                        <input
                          type="number"
                          min="1"
                          max="480"
                          value={settings.security.sessionTimeout}
                          onChange={(e) => updateSettings('security', 'sessionTimeout', parseInt(e.target.value) || 60)}
                          className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Max Login Attempts</label>
                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={settings.security.maxLoginAttempts}
                          onChange={(e) => updateSettings('security', 'maxLoginAttempts', parseInt(e.target.value) || 5)}
                          className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Password Expiry (days)</label>
                        <input
                          type="number"
                          min="30"
                          max="365"
                          value={settings.security.passwordExpiry}
                          onChange={(e) => updateSettings('security', 'passwordExpiry', parseInt(e.target.value) || 90)}
                          className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-stone-200">
                <button
                  onClick={() => addNotification('All settings saved successfully!')}
                  className="flex items-center gap-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                >
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, [activeSettingsTab, settings, updateSettings, addNotification]);

  const renderContent = useCallback(() => {
    switch (activeTab) {
      case "overview":
        return renderOverview();
      case "products":
        return renderProducts();
      case "orders":
        return renderOrders();
      case "customers":
        return renderCustomers();
      case "analytics":
        return renderAnalytics();
      case "settings":
        return renderSettings();
      default:
        return renderOverview();
    }
  }, [activeTab, renderOverview, renderProducts, renderOrders, renderCustomers, renderAnalytics, renderSettings]);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Notifications */}
      <NotificationToast />

      {/* Add Product Modal */}
      <AddProductModal />

      {/* Edit Product Modal */}
      <EditProductModal />

      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-cormorant text-2xl font-light text-stone-800">
                Kalaswati <em className="text-amber-600">Admin</em>
              </h1>
              <p className="text-sm text-stone-500">Art Collection Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              className="relative p-2 text-stone-600 hover:text-amber-600 transition-colors"
              onClick={() => addNotification('You have 3 new notifications', 'info')}
              title="Notifications"
            >
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-stone-200">
              <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-stone-600">A</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-stone-800">Admin User</p>
                <p className="text-xs text-stone-500">admin@kalaswati.com</p>
              </div>
            </div>
            
            <button
              className="p-2 text-stone-600 hover:text-red-600 transition-colors"
              title="Logout"
              onClick={() => addNotification('Logged out successfully', 'info')}
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-stone-200 min-h-screen sticky top-[73px]">
          <nav className="p-6">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <motion.button
                    whileHover={{ x: 4 }}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      activeTab === item.id
                        ? 'bg-amber-50 text-amber-700 border-r-4 border-amber-600'
                        : 'text-stone-600 hover:bg-stone-50 hover:text-stone-800'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {renderContent()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;