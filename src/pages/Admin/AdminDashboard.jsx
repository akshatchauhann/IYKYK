import React, { useState } from "react";
import { motion } from "framer-motion";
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
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data
  const stats = [
    {
      title: "Total Revenue",
      value: "$284,750",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      title: "Total Orders",
      value: "1,847",
      change: "+8.2%",
      icon: ShoppingCart,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Active Users",
      value: "12,435",
      change: "+15.3%",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Products",
      value: "342",
      change: "+5.1%",
      icon: Package,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    }
  ];

  const recentOrders = [
    {
      id: "#KAL-001",
      customer: "Elena Vasquez",
      product: "Renaissance Masterworks Collection",
      amount: "$2,450",
      status: "Completed",
      date: "2024-03-15"
    },
    {
      id: "#KAL-002",
      customer: "Marco Benedetti",
      product: "Venetian Cartography Set",
      amount: "$1,890",
      status: "Processing",
      date: "2024-03-14"
    },
    {
      id: "#KAL-003",
      customer: "Sophie Dubois",
      product: "Art Nouveau Poster Collection",
      amount: "$3,200",
      status: "Shipped",
      date: "2024-03-13"
    },
    {
      id: "#KAL-004",
      customer: "James Morrison",
      product: "Antique Map Bundle",
      amount: "$1,650",
      status: "Pending",
      date: "2024-03-12"
    }
  ];

  const products = [
    {
      id: 1,
      name: "Madonna and Child Study",
      collection: "Renaissance Masterworks",
      price: "$4,500",
      stock: 1,
      status: "Active",
      image: "/images/renaissance-1.jpg"
    },
    {
      id: 2,
      name: "Venetian Trade Route Map",
      collection: "Maritime Cartography",
      price: "$2,800",
      stock: 3,
      status: "Active",
      image: "/images/maps-1.jpg"
    },
    {
      id: 3,
      name: "Moulin Rouge Poster",
      collection: "Art Nouveau Posters",
      price: "$1,950",
      stock: 2,
      status: "Low Stock",
      image: "/images/posters-1.jpg"
    }
  ];

  const menuItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "products", label: "Products", icon: Package },
    { id: "customers", label: "Customers", icon: Users },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  const renderOverview = () => (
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
            <Link to="#" className="text-amber-600 hover:text-amber-700 text-sm font-medium">
              View All →
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentOrders.map((order, index) => (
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
                  <p className="font-semibold text-stone-800">{order.amount}</p>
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
              className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg hover:from-amber-100 hover:to-amber-200 transition-all duration-300 group"
            >
              <Plus className="w-6 h-6 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">Add Product</p>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-300 group"
            >
              <Users className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">Manage Users</p>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 group"
            >
              <BarChart3 className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">View Reports</p>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all duration-300 group"
            >
              <Settings className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-stone-800">Settings</p>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderProducts = () => (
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
            className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-lg focus:border-amber-500 focus:outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors">
          <Filter className="w-5 h-5" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-4 py-3 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors">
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
              {products.map((product, index) => (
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
                      />
                      <div>
                        <p className="font-medium text-stone-800">{product.name}</p>
                        <p className="text-sm text-stone-500">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-stone-600">{product.collection}</td>
                  <td className="py-4 px-6 font-semibold text-stone-800">{product.price}</td>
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
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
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
  );

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return renderOverview();
      case "products":
        return renderProducts();
      case "orders":
        return (
          <div className="text-center py-20">
            <ShoppingCart className="w-16 h-16 text-stone-400 mx-auto mb-4" />
            <h3 className="font-cormorant text-2xl text-stone-600 mb-2">Orders Management</h3>
            <p className="text-stone-500">Orders management interface coming soon...</p>
          </div>
        );
      case "customers":
        return (
          <div className="text-center py-20">
            <Users className="w-16 h-16 text-stone-400 mx-auto mb-4" />
            <h3 className="font-cormorant text-2xl text-stone-600 mb-2">Customer Management</h3>
            <p className="text-stone-500">Customer management interface coming soon...</p>
          </div>
        );
      case "analytics":
        return (
          <div className="text-center py-20">
            <TrendingUp className="w-16 h-16 text-stone-400 mx-auto mb-4" />
            <h3 className="font-cormorant text-2xl text-stone-600 mb-2">Analytics Dashboard</h3>
            <p className="text-stone-500">Advanced analytics coming soon...</p>
          </div>
        );
      case "settings":
        return (
          <div className="text-center py-20">
            <Settings className="w-16 h-16 text-stone-400 mx-auto mb-4" />
            <h3 className="font-cormorant text-2xl text-stone-600 mb-2">Settings</h3>
            <p className="text-stone-500">Settings panel coming soon...</p>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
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
            <button className="relative p-2 text-stone-600 hover:text-amber-600 transition-colors">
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
            
            <Link
              to="/admin/login"
              className="p-2 text-stone-600 hover:text-red-600 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </Link>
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