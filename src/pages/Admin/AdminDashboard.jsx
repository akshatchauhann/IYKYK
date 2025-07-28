import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Card,
  CardContent,
  Input,
  Button,
} from "./AdminUI";
import {
  Bell,
  Users,
  Settings,
  BarChart,
  ClipboardList,
  Plus,
  Package,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  Upload,
  Image as ImageIcon,
  Menu,
  X,
} from "lucide-react";

import ProductForm from "./components/ProductForm";
import AllProducts from "./components/AllProducts";
import Orders from "./components/Orders";
import Notifications from "./components/Notifications";
import AdminCustomers from "./components/AdminCustomers";
import AdminAnalytics from "./components/AdminAnalytics";
import AdminSettings from "./components/AdminSettings";

const BASE_URL = "https://gurugramartco-156182032376.asia-south2.run.app";

// Enhanced TabsList Component with Perfect Responsiveness
const ResponsiveTabsList = ({ children, className = "" }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <div className="w-full mb-6 sm:mb-8">
      {/* Mobile Dropdown Menu (xs to sm) */}
      <div className="block sm:hidden">
        <div className="relative">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white border border-stone-300 rounded-xl shadow-sm text-stone-700 hover:bg-stone-50 transition-colors"
          >
            <span className="text-sm font-medium">Dashboard Menu</span>
            {showMobileMenu ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>

          {showMobileMenu && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-stone-200 rounded-xl shadow-lg z-50 py-2">
              <div className="grid grid-cols-1 gap-1">
                {React.Children.map(children, (child) =>
                  React.cloneElement(child, {
                    ...child.props,
                    setShowMobileMenu,
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tablet and Desktop Tabs (sm and up) */}
      <div className="hidden sm:block">
        <div className="bg-white rounded-2xl p-1.5 shadow-lg border border-stone-200/50 backdrop-blur-sm overflow-x-auto">
          <div className="flex gap-1 min-w-max sm:min-w-0 sm:flex-wrap">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced TabsTrigger Component
const ResponsiveTabsTrigger = ({
  value,
  children,
  activeTab,
  setActiveTab,
  setShowMobileMenu,
}) => {
  const isActive = activeTab === value;

  return (
    <>
      {/* Mobile Version - Full width dropdown items */}
      <button
        onClick={() => {
          setActiveTab(value);
          // Close mobile menu after selection
          if (setShowMobileMenu) {
            setShowMobileMenu(false);
          }
        }}
        className={`
          sm:hidden w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200 mx-2
          ${
            isActive
              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md"
              : "text-stone-700 hover:bg-stone-50"
          }
        `}
      >
        {children}
      </button>

      {/* Tablet and Desktop Version */}
      <button
        onClick={() => setActiveTab(value)}
        className={`
          hidden sm:flex items-center justify-center px-2 sm:px-3 lg:px-4 py-2 sm:py-2.5 rounded-xl font-medium transition-all duration-300 ease-out
          text-xs sm:text-sm lg:text-base whitespace-nowrap
          flex-1 sm:flex-initial min-w-0
          
          ${
            isActive
              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg transform scale-105 border-2 border-amber-400"
              : "bg-stone-50 text-stone-700 hover:bg-stone-100 hover:text-stone-900 border-2 border-transparent hover:border-stone-200"
          }
        `}
      >
        {children}
      </button>
    </>
  );
};

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [mainCategory, setMainCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    discount: "",
    artist: "",
    stock: "",
    images: [],
  });
  const [formMode, setFormMode] = useState("add");
  const [editingProduct, setEditingProduct] = useState(null);

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [activeTab, setActiveTab] = useState("addProduct");
  const socketRef = useRef(null);

  const fileInputRef = useRef();

  // Fetch dashboard data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, custRes] = await Promise.all([
          fetch(`${BASE_URL}/orders/all`, {
            method: "GET",
            credentials: "include",
          })
            .then((res) => res.json())
            .then((data) => {
              console.log("Orders:", data);
              return data; // ✅ Important: return data here
            })
            .catch((err) => {
              console.error("Error fetching orders:", err);
              return []; // ✅ Return empty array to avoid undefined
            }),

          fetch(`${BASE_URL}/users/getAll`, {
            method: "GET",
            credentials: "include",
          })
            .then((res) => res.json())
            .then((data) => {
              console.log("✅ Customers fetched from /users/getAll:", data);
              return data;
            }),
        ]);

        setOrders(ordersRes);
        setCustomers(custRes);
      } catch (err) {
        console.error("Failed to fetch:", err);
        setError("Failed to load dashboard data.");
      }
    };

    fetchData();
  }, []);

  // Connect to admin socket and listen for notifications
  useEffect(() => {
    // Get token from localStorage instead of cookies
    let token = localStorage.getItem("accessToken");
    if (!token) {
      console.log("No token found in localStorage for admin socket connection");
      return;
    }
    console.log("AdminDashboard socket token from localStorage:", token);

    const socket = io(
      "https://gurugramartco-156182032376.asia-south2.run.app/admin",
      {
        auth: { token },
        withCredentials: true,
      }
    );

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("✅ Admin socket connected:", socket.id);
    });

    socket.on("admin-notification", (data) => {
      console.log("🔔 Received admin-notification:", data);

      const now = new Date();
      const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      const date = now.toLocaleDateString();

      const newNotif = {
        id: Date.now(),
        title:
          data.type === "order"
            ? "New Order Placed"
            : data.type === "user"
            ? "New User Registered"
            : data.type === "stock"
            ? "Low Stock Alert"
            : data.type === "payment"
            ? "Payment Completed"
            : "Notification",
        message: data.message,
        type: data.type,
        time,
        date,
        user: data.user || "Unknown",
        orderId: data.orderId || "-",
        address: data.address || "-",
        productName: data.productName || undefined,
        stock: data.stock || undefined,
        userName: data.userName || "N/A",
        userEmail: data.userEmail || "N/A",
      };

      setNotifications((prev) => [newNotif, ...prev]);
    });

    socket.on("connect_error", (err) => {
      console.error("Admin socket connection error:", err.message);
    });

    return () => socket.disconnect();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeTab !== "customers") {
      setSelectedCustomer(null);
    }
  }, [activeTab]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setProductData((prev) => ({ ...prev, images: files }));
    setImageFiles(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(previews);

    // Revoke previous object URLs to avoid memory leaks
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  };

  const resetForm = () => {
    setProductData({
      name: "",
      description: "",
      price: "",
      discount: "",
      artist: "",
      stock: "",
      images: [],
    });
    setMainCategory("");
    setSubCategory("");
    setPreviewUrls([]);
    setEditingProduct(null);
    setFormMode("add");
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!mainCategory) {
      alert("Please select a main category.");
      return;
    }

    if (!subCategory) {
      alert("Please select a subcategory.");
      return;
    }

    console.log(
      "Adding product with mainCategory:",
      mainCategory,
      "subCategory:",
      subCategory
    );

    const formData = new FormData();

    Object.entries(productData).forEach(([key, value]) => {
      if (key !== "images") formData.append(key, value);
    });
    formData.append("category_main", mainCategory);
    formData.append("category_sub", subCategory);
    productData.images.forEach((file) => formData.append("images", file));

    try {
      const res = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/products",
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );
      const result = await res.json();
      if (!res.ok) throw new Error("Failed to add product");
      setProducts((prev) => [...prev, result]);
      resetForm();
    } catch (err) {
      console.error("Add product error:", err);
    }
  };

  const handleEditClick = (product) => {
    setFormMode("edit");
    setEditingProduct(product);
    setProductData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      discount: product.discount || "",
      artist: product.artist || "",
      stock: product.stock || "",
      images: [],
    });
    setMainCategory(product.category?.main || "");
    setSubCategory(product.category?.sub || "");
    setPreviewUrls([]);
    setActiveTab("addProduct");
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) {
      console.error("No product selected for editing");
      return;
    }
    const formData = new FormData();

    Object.entries(productData).forEach(([key, value]) => {
      if (key !== "images") formData.append(key, value);
    });
    formData.append("category_main", mainCategory);
    formData.append("category_sub", subCategory);
    productData.images.forEach((file) => formData.append("images", file));

    try {
      const res = await fetch(
        `https://gurugramartco-156182032376.asia-south2.run.app/products/${editingProduct._id}`,
        {
          method: "PUT",
          credentials: "include",
          body: formData,
        }
      );
      const result = await res.json();
      if (!res.ok) throw new Error("Failed to update product");
      setProducts((prev) =>
        prev.map((prod) => (prod._id === editingProduct._id ? result : prod))
      );
      resetForm();
      setFormMode("add");
    } catch (err) {
      console.error("Update product error:", err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/products`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data);

      // Extract unique categories
      const uniqueCategories = [
        ...new Set(data.map((product) => product.category.main)),
      ];
      setCategories(uniqueCategories);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError("Failed to load products.");
    }
  };

  const fetchCustomerProfile = async (userId) => {
    try {
      setLoadingProfile(true);
      const res = await fetch(`${BASE_URL}/admin/profile/${userId}`, {
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to fetch profile");

      const data = await res.json();
      setSelectedCustomer(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load user profile.");
    } finally {
      setLoadingProfile(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      const res = await fetch(
        `https://gurugramartco-156182032376.asia-south2.run.app/products/${id}`,
        {
          method: "DELETE",
          credentials: "include", // required if using session/cookie auth
        }
      );

      if (!res.ok) throw new Error("Failed to delete");

      const result = await res.json();
      alert(result.message); // "Product deleted"

      // Optional: update UI
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header - Enhanced responsive design */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-900 shadow-2xl">
        <div className="px-3 sm:px-4 lg:px-8 py-3 sm:py-4 lg:py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="font-light text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl tracking-[0.1em] sm:tracking-[0.2em] lg:tracking-[0.3em] xl:tracking-[0.4em] text-amber-100 mb-1 sm:mb-2 font-serif truncate">
                Gurugram Gallery of Art
              </h1>
              <p className="text-amber-200/80 text-xs sm:text-sm tracking-[0.05em] sm:tracking-[0.1em] lg:tracking-[0.2em] font-light">
                ADMIN DASHBOARD
              </p>
            </div>

            {/* Desktop Actions */}
            <div className="hidden sm:flex items-center space-x-2 lg:space-x-4">
              <div className="bg-amber-600/20 backdrop-blur-sm rounded-full p-2 lg:p-3">
                <Bell className="w-4 h-4 lg:w-5 lg:h-5 text-amber-200" />
              </div>
              <div className="bg-amber-600/20 backdrop-blur-sm rounded-full p-2 lg:p-3">
                <Settings className="w-4 h-4 lg:w-5 lg:h-5 text-amber-200" />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="sm:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="bg-amber-600/20 backdrop-blur-sm rounded-full p-2"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-amber-200" />
                ) : (
                  <Menu className="w-5 h-5 text-amber-200" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu - Enhanced */}
          {isMobileMenuOpen && (
            <div className="sm:hidden mt-3 pt-3 border-t border-amber-600/20">
              <div className="flex justify-center space-x-4">
                <div className="bg-amber-600/20 backdrop-blur-sm rounded-full p-2">
                  <Bell className="w-4 h-4 text-amber-200" />
                </div>
                <div className="bg-amber-600/20 backdrop-blur-sm rounded-full p-2">
                  <Settings className="w-4 h-4 text-amber-200" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-3 sm:px-4 lg:px-8 py-4 sm:py-6 lg:py-8">
        {error && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm sm:text-base">
            {error}
          </div>
        )}

        {/* Quick Stats - Enhanced responsive grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <div className="bg-gradient-to-br from-white to-amber-50/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 shadow-lg border border-amber-100/50">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Total Orders
                </p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-stone-800">
                  {analytics.totalOrders || 0}
                </p>
              </div>
              <div className="bg-amber-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-2 sm:ml-3">
                <Package className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-amber-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-emerald-50/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 shadow-lg border border-emerald-100/50">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Revenue
                </p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-stone-800">
                  ₹{analytics.totalRevenue || 0}
                </p>
              </div>
              <div className="bg-emerald-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-2 sm:ml-3">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-emerald-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 shadow-lg border border-blue-100/50">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Customers
                </p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-stone-800">
                  {customers.length}
                </p>
              </div>
              <div className="bg-blue-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-2 sm:ml-3">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 shadow-lg border border-purple-100/50 xs:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Top Artist
                </p>
                <p className="text-sm sm:text-base lg:text-lg font-semibold text-stone-800 truncate">
                  {analytics.topArtist || "N/A"}
                </p>
              </div>
              <div className="bg-purple-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-2 sm:ml-3">
                <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-purple-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Responsive Tab Navigation */}
        <ResponsiveTabsList>
          <ResponsiveTabsTrigger
            value="addProduct"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            {/* Full label on mobile, adaptive on desktop */}
            <span className="sm:hidden">Add Artwork</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              Add Artwork
            </span>
            <span className="hidden lg:inline xl:hidden">Add</span>
          </ResponsiveTabsTrigger>
          <ResponsiveTabsTrigger
            value="allProducts"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            <span className="sm:hidden">All Products</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              All Products
            </span>
            <span className="hidden lg:inline xl:hidden">Products</span>
          </ResponsiveTabsTrigger>

          <ResponsiveTabsTrigger
            value="orders"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <ClipboardList className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            <span className="sm:hidden">Orders</span>
            <span className="hidden sm:inline">Orders</span>
          </ResponsiveTabsTrigger>

          <ResponsiveTabsTrigger
            value="notifications"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <Bell className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            <span className="sm:hidden">Notifications</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              Notifications
            </span>
            <span className="hidden lg:inline xl:hidden">Notif</span>
          </ResponsiveTabsTrigger>

          <ResponsiveTabsTrigger
            value="customers"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            <span className="sm:hidden">Customers</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              Customers
            </span>
            <span className="hidden lg:inline xl:hidden">Users</span>
          </ResponsiveTabsTrigger>

          <ResponsiveTabsTrigger
            value="analytics"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <BarChart className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            <span className="sm:hidden">Analytics</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              Analytics
            </span>
            <span className="hidden lg:inline xl:hidden">Stats</span>
          </ResponsiveTabsTrigger>

          <ResponsiveTabsTrigger
            value="settings"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            <Settings className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
            <span className="sm:hidden">Settings</span>
            <span className="hidden sm:inline lg:hidden xl:inline">
              Settings
            </span>
            <span className="hidden lg:inline xl:hidden">Set</span>
          </ResponsiveTabsTrigger>
        </ResponsiveTabsList>

        {/* Tab Content */}
        {/* Add Product - Enhanced responsive form */}
        {(activeTab === "addProduct" || activeTab === "editProduct") && (
          <ProductForm
            productData={productData}
            setProductData={setProductData}
            mainCategory={mainCategory}
            setMainCategory={setMainCategory}
            subCategory={subCategory}
            setSubCategory={setSubCategory}
            previewUrls={previewUrls}
            setPreviewUrls={setPreviewUrls}
            imageFiles={imageFiles}
            setImageFiles={setImageFiles}
            formMode={formMode}
            handleAddProduct={handleAddProduct}
            handleUpdateProduct={handleUpdateProduct}
            handleImageChange={handleImageChange}
            fileInputRef={fileInputRef}
          />
        )}

        {/* All Products */}
        {activeTab === "allProducts" && (
          <AllProducts
            products={products}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            handleEditClick={handleEditClick}
            deleteProduct={deleteProduct}
          />
        )}

        {/* Orders - Enhanced responsive design */}
        {activeTab === "orders" && (
          <Orders
            orders={orders}
            fetchCustomerProfile={fetchCustomerProfile}
            loadingProfile={loadingProfile}
            selectedCustomer={selectedCustomer}
            setSelectedCustomer={setSelectedCustomer}
          />
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <Notifications notifications={notifications} />
        )}

        {/* Customers */}
        {activeTab === "customers" && (
          <AdminCustomers
            customers={customers}
            fetchCustomerProfile={fetchCustomerProfile}
            loadingProfile={loadingProfile}
            selectedCustomer={selectedCustomer}
            setSelectedCustomer={setSelectedCustomer}
          />
        )}

        {/* Analytics */}
        {activeTab === "analytics" && (
          <AdminAnalytics analytics={analytics} customers={customers} />
        )}

        {/* Settings */}
        {activeTab === "settings" && <AdminSettings />}
      </div>
    </div>
  );
};

export default AdminDashboard;
