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

const BASE_URL = "http://localhost:5005";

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

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [activeTab, setActiveTab] = useState("addProduct");
  const socketRef = useRef(null);

  const fileInputRef = useRef();

  // Fetch dashboard data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes] = await Promise.all([
          // fetch(`${BASE_URL}/orders`).then((res) => res.json()),
          // fetch(`${BASE_URL}/notifications`).then((res) => res.json()),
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

        // setOrders(ordersRes);
        // setNotifications(notifRes);
        setCustomers(custRes);
        // setAnalytics(analyticsRes);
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

    const socket = io("http://localhost:5005/admin", {
      auth: { token },
      withCredentials: true,
    });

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

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter((file) =>
      ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)
    );

    if (validFiles.length === 0) {
      alert("Please upload valid image files (JPG, JPEG, PNG, WEBP).");
      return;
    }

    setImageFiles(validFiles);
    setPreviewUrls(validFiles.map((file) => URL.createObjectURL(file)));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (!imageFiles || imageFiles.length === 0) {
      alert("Please upload at least one product image.");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name.value);
    formData.append("description", form.description.value);
    formData.append("price", Number(form.price.value));
    formData.append("discount", Number(form.discount.value));
    formData.append("artist", form.artist.value);
    formData.append("category_main", mainCategory);
    formData.append("category_sub", subCategory);

    formData.append("stock", form.stock.value);

    // ✅ Append multiple images to 'images' field
    for (const file of imageFiles) {
      formData.append("images", file); // must match backend multer.array("images")
    }

    try {
      const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to add product");

      const saved = await res.json();
      setProducts((prev) => [...prev, saved]);
      form.reset();
      setImageFiles([]); // ✅ reset image list
      setPreviewUrls([]);
    } catch (err) {
      console.error(err);
      setError("Could not save product.");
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
        {activeTab === "addProduct" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  Add New Artwork
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Curate masterpieces for your gallery collection
                </p>
              </div>

              <form
                onSubmit={handleAddProduct}
                className="space-y-4 sm:space-y-6"
              >
                {/* Enhanced responsive grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Product Name
                    </label>
                    <Input
                      name="name"
                      placeholder="Enter Product Name"
                      required
                      className="text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Artist Name
                    </label>
                    <Input
                      name="artist"
                      placeholder="Enter artist name"
                      required
                      className="text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Price (₹)
                    </label>
                    <Input
                      name="price"
                      placeholder="0.00"
                      type="number"
                      step="0.01"
                      required
                      className="text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Discount (%)
                    </label>
                    <Input
                      name="discount"
                      placeholder="0"
                      type="number"
                      min="0"
                      max="100"
                      className="text-sm sm:text-base"
                    />
                  </div>
                </div>

                {/* Enhanced textarea */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700">
                    Description
                  </label>
                  <textarea
                    name="description"
                    placeholder="Describe the artwork, its inspiration, and unique qualities..."
                    required
                    rows={3}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300 ease-out hover:border-amber-400/50 hover:bg-white resize-none text-sm sm:text-base"
                  />
                </div>

                {/* Enhanced grid for category and stock */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {/* Main Category */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Main Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      className="w-full px-4 py-2 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                      value={mainCategory}
                      onChange={(e) => {
                        setMainCategory(e.target.value);
                        setSubCategory("");
                      }}
                    >
                      <option value="">Select Main Category</option>
                      <option value="Artwork">Artwork</option>
                      <option value="Poster">Poster</option>
                      <option value="Map">Map</option>
                      <option value="Documents">Documents</option>
                    </select>
                  </div>

                  {/* Subcategory */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Subcategory <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="category"
                      required
                      disabled={!mainCategory}
                      className="w-full px-4 py-2 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 disabled:opacity-50"
                      value={subCategory}
                      onChange={(e) => setSubCategory(e.target.value)}
                    >
                      <option value="">Select Subcategory</option>
                      {mainCategory === "Artwork" && (
                        <>
                          <option value="Indian Modern">Indian Modern</option>
                          <option value="Indian Contemporary">
                            Indian Contemporary
                          </option>
                          <option value="Foreign Modern">Foreign Modern</option>
                          <option value="Foreign Contemporary">
                            Foreign Contemporary
                          </option>
                          <option value="Hindu">Hindu</option>
                          <option value="Mughal">Mughal</option>
                        </>
                      )}
                      {mainCategory === "Poster" && (
                        <>
                          <option value="Indian Advertising">
                            Indian Advertising
                          </option>
                          <option value="Foreign Advertising">
                            Foreign Advertising
                          </option>
                          <option value="Indian Movies & Television Shows">
                            Indian Movies & Television Shows
                          </option>
                          <option value="Foreign Movies & Television Shows">
                            Foreign Movies & Television Shows
                          </option>
                          <option value="Indian Historical">
                            Indian Historical
                          </option>
                          <option value="Foreign Historical">
                            Foreign Historical
                          </option>
                          <option value="Cartoon Characters">
                            Cartoon Characters
                          </option>
                        </>
                      )}
                      {mainCategory === "Map" && (
                        <>
                          <option value="Indian Antiquarian">
                            Indian Antiquarian
                          </option>
                          <option value="Foreign Antiquarian">
                            Foreign Antiquarian
                          </option>
                        </>
                      )}
                      {mainCategory === "Documents" && (
                        <>
                          <option value="Historical">Historical</option>
                          <option value="Science and Mathematics">
                            Science and Mathematics
                          </option>
                          <option value="Notable Personalities">
                            Notable Personalities
                          </option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700">
                    Stock Count <span className="text-red-500">*</span>
                  </label>
                  <Input
                    name="stock"
                    placeholder="e.g., 5"
                    required
                    type="number"
                    min="1"
                    className="text-sm sm:text-base"
                  />
                </div>

                {/* Enhanced responsive image upload */}
                <div className="space-y-3 sm:space-y-4">
                  <label className="text-sm font-medium text-stone-700">
                    Artwork Images
                  </label>
                  <div className="border-2 border-dashed border-stone-300 rounded-xl p-4 sm:p-6 lg:p-8 text-center hover:border-amber-500 transition-colors duration-300">
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      className="hidden"
                      multiple
                    />

                    {imageFiles.length > 0 ? (
                      <div className="space-y-3 sm:space-y-4">
                        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3 justify-items-center">
                          {previewUrls.map((url, idx) => (
                            <img
                              key={idx}
                              src={url}
                              alt={`Preview ${idx}`}
                              className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-cover rounded-lg shadow"
                            />
                          ))}
                        </div>
                        <Button
                          type="button"
                          onClick={() => fileInputRef.current.click()}
                          className="bg-stone-600 hover:bg-stone-700 text-white text-sm sm:text-base px-4 sm:px-6"
                        >
                          Change Images
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-3 sm:space-y-4">
                        <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto">
                          <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-stone-500" />
                        </div>
                        <div>
                          <p className="text-stone-700 font-medium mb-1 text-sm sm:text-base">
                            Upload artwork images
                          </p>
                          <p className="text-stone-500 text-xs sm:text-sm">
                            JPG, JPEG, PNG, or WEBP up to 10MB each
                          </p>
                        </div>
                        <Button
                          type="button"
                          onClick={() => fileInputRef.current.click()}
                          className="bg-stone-600 hover:bg-stone-700 text-white text-sm sm:text-base px-4 sm:px-6"
                        >
                          Choose Files
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 sm:pt-4 flex justify-center">
                  <Button
                    type="submit"
                    className="w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base flex justify-center"
                  >
                    Add Product
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* All Products */}
        {activeTab === "allProducts" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  All Products
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Manage your complete artwork collection
                </p>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === "all"
                        ? "bg-amber-500 text-white"
                        : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? "bg-amber-500 text-white"
                          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Grid */}
              {products.length ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {products
                    .filter(
                      (product) =>
                        selectedCategory === "all" ||
                        product.category.main === selectedCategory
                    )
                    .map((product) => (
                      <div
                        key={product._id}
                        className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                      >
                        {/* Product Image */}
                        <div className="h-[250px] w-full bg-stone-100 relative">
                          {product.images && product.images.length > 0 ? (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ImageIcon className="w-12 h-12 text-stone-400" />
                            </div>
                          )}
                          <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-md text-xs font-medium">
                            {product.category.main}
                          </div>
                        </div>

                        {/* Product Details */}
                        <div className="p-4">
                          <h3 className="font-semibold text-stone-800 text-lg mb-1 truncate">
                            {product.name}
                          </h3>
                          <p className="text-stone-600 text-sm mb-2">
                            by {product.artist}
                          </p>
                          <p className="text-stone-700 text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>

                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg font-bold text-stone-800">
                                ₹{product.price}
                              </span>
                              {product.discount > 0 && (
                                <span className="text-sm text-green-600 font-medium">
                                  {product.discount}% off
                                </span>
                              )}
                            </div>
                            <span className="text-sm text-stone-600">
                              Stock: {product.stock}
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-2">
                            <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2">
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm py-2">
                              <Trash2 className="w-3 h-3 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Package className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
                  </div>
                  <p className="text-stone-600 text-sm sm:text-base">
                    No products found
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Orders - Enhanced responsive design */}
        {activeTab === "orders" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  Active Orders
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Manage customer orders and fulfillment
                </p>
              </div>

              {orders.length ? (
                <div className="space-y-3 sm:space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order._id || order.email}
                      className="bg-gradient-to-r from-white to-blue-50/10 rounded-xl p-3 sm:p-4 lg:p-6 border border-blue-200/50 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                        <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                          <div className="bg-blue-100 rounded-full w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center flex-shrink-0">
                            <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-600" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-stone-800 text-sm sm:text-base truncate">
                              {order.name}
                            </h3>
                            <p className="text-stone-600 text-xs sm:text-sm truncate">
                              {order.email}
                            </p>
                          </div>
                        </div>
                        <Button
                          onClick={() => fetchCustomerProfile(order._id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm flex-shrink-0 w-full sm:w-auto"
                          disabled={loadingProfile}
                        >
                          {loadingProfile ? "Loading..." : "View Profile"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <ClipboardList className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
                  </div>
                  <p className="text-stone-600 text-sm sm:text-base">
                    No orders found yet
                  </p>
                </div>
              )}

              {/* Enhanced responsive customer profile modal */}
              {selectedCustomer && (
                <div className="mt-4 sm:mt-6 p-3 sm:p-4 lg:p-6 bg-white rounded-xl shadow-lg border border-stone-200">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 space-y-2 sm:space-y-0">
                    <h3 className="text-lg sm:text-xl font-semibold text-stone-800">
                      Customer Profile
                    </h3>
                    <Button
                      onClick={() => setSelectedCustomer(null)}
                      className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-3 py-1.5 text-sm w-full sm:w-auto"
                    >
                      Close
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    {/* User Details */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                        Personal Information
                      </h4>
                      <div className="space-y-2 text-sm sm:text-base">
                        <p className="flex flex-col xs:flex-row xs:justify-between">
                          <strong className="text-stone-700">Name:</strong>
                          <span className="text-stone-600">
                            {selectedCustomer.user.name}
                          </span>
                        </p>
                        <p className="flex flex-col xs:flex-row xs:justify-between">
                          <strong className="text-stone-700">Email:</strong>
                          <span className="text-stone-600 break-all">
                            {selectedCustomer.user.email}
                          </span>
                        </p>
                        <p className="flex flex-col xs:flex-row xs:justify-between">
                          <strong className="text-stone-700">Phone:</strong>
                          <span className="text-stone-600">
                            {selectedCustomer.user.phone}
                          </span>
                        </p>
                        <p className="flex flex-col xs:flex-row xs:justify-between">
                          <strong className="text-stone-700">
                            Registered:
                          </strong>
                          <span className="text-stone-600 text-xs sm:text-sm">
                            {new Date(
                              selectedCustomer.user.createdAt
                            ).toLocaleDateString()}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Addresses */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                        Addresses
                      </h4>
                      {selectedCustomer.addresses.length ? (
                        <div className="space-y-3">
                          {selectedCustomer.addresses.map((addr) => (
                            <div
                              key={addr._id}
                              className="bg-stone-50 rounded-lg p-3 border border-stone-200"
                            >
                              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                                {addr.street}, {addr.city}, {addr.state} -{" "}
                                {addr.pincode}
                              </p>
                              <p className="text-xs text-stone-500 mt-1">
                                Phone: {addr.phone}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-stone-500 italic">
                          No addresses found.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Orders Section */}
                  <div className="mt-4 sm:mt-6 pt-4 border-t border-stone-200">
                    <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                      Order History
                    </h4>
                    {selectedCustomer.orders.length ? (
                      <div className="space-y-3">
                        {selectedCustomer.orders.map((order) => (
                          <div
                            key={order.id}
                            className="bg-stone-50 rounded-lg p-3 sm:p-4 border border-stone-200"
                          >
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-1 sm:space-y-0">
                              <div className="flex-1">
                                <p className="font-medium text-stone-800 text-sm sm:text-base">
                                  Order #{order.id}
                                </p>
                                <p className="text-xs sm:text-sm text-stone-600">
                                  Amount: ₹{order.total} • Status:{" "}
                                  {order.status} • Payment:{" "}
                                  {order.paymentStatus}
                                </p>
                              </div>
                              <span className="text-xs text-stone-500 sm:ml-4 flex-shrink-0">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-stone-500 italic">
                        No orders found.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  Notifications
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Stay updated with gallery activities and alerts
                </p>
              </div>

              {notifications.length ? (
                <div className="space-y-3 sm:space-y-4">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="flex items-start space-x-3 sm:space-x-4"
                    >
                      <div className="bg-amber-100 rounded-full p-1.5 sm:p-2 flex-shrink-0">
                        <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                          {notif.type === "order" &&
                            `New Order #${notif.orderId}`}
                          {notif.type === "user" &&
                            `New User: ${notif.userName ?? "N/A"}`}
                          {notif.type === "stock" &&
                            `Low Stock: ${notif.productName || "N/A"}`}
                          {notif.type === "payment" &&
                            `Payment Completed for Order #${notif.orderId}`}
                          {!["order", "user", "stock", "payment"].includes(
                            notif.type
                          ) && "Notification"}
                        </h3>

                        {notif.type === "order" && (
                          <>
                            <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                              Customer: {notif.user}
                            </p>
                            <p className="text-stone-600 text-xs sm:text-sm truncate">
                              Delivery Address: {notif.address}
                            </p>
                          </>
                        )}

                        {notif.type === "user" && (
                          <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                            Email: {notif.userEmail}
                          </p>
                        )}

                        {notif.type === "stock" && (
                          <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                            Stock Left: {notif.stock ?? "N/A"}
                          </p>
                        )}

                        {notif.type === "payment" && (
                          <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                            Amount: ₹{notif.amount}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Bell className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
                  </div>
                  <p className="text-stone-600 text-sm sm:text-base">
                    No new notifications
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Customers */}
        {activeTab === "customers" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  Gallery Customers
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Manage your art enthusiast community
                </p>
              </div>

              {customers.length ? (
                <div className="space-y-3 sm:space-y-4">
                  {customers.map((cust) => (
                    <div key={cust._id || cust.email}>
                      {/* Customer Card */}
                      <div className="bg-gradient-to-r from-white to-blue-50/10 rounded-xl p-3 sm:p-4 lg:p-6 border border-blue-200/50 hover:shadow-md transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                          <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                            <div className="bg-blue-100 rounded-full w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center flex-shrink-0">
                              <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-600" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-semibold text-stone-800 text-sm sm:text-base truncate">
                                {cust.name}
                              </h3>
                              <p className="text-stone-600 text-xs sm:text-sm truncate">
                                {cust.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              onClick={() => fetchCustomerProfile(cust._id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm flex-shrink-0 w-full sm:w-auto"
                              disabled={loadingProfile}
                            >
                              {loadingProfile &&
                              selectedCustomer?.user?.email === cust.email
                                ? "Loading..."
                                : "View Profile"}
                            </Button>
                            {/* Close button - only show if this customer's profile is selected */}
                            {selectedCustomer &&
                              (selectedCustomer.user._id === cust._id ||
                                selectedCustomer.user.email === cust.email) && (
                                <Button
                                  onClick={() => setSelectedCustomer(null)}
                                  className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-3 py-1.5 text-xs sm:text-sm w-full sm:w-auto"
                                >
                                  Close
                                </Button>
                              )}
                          </div>
                        </div>
                      </div>

                      {/* Customer Profile Panel - Show only for the selected customer */}
                      {selectedCustomer &&
                        (selectedCustomer.user._id === cust._id ||
                          selectedCustomer.user.email === cust.email) && (
                          <div className="mt-4 p-3 sm:p-4 lg:p-6 bg-white rounded-xl shadow-lg border border-stone-200">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 space-y-2 sm:space-y-0">
                              <h3 className="text-lg sm:text-xl font-semibold text-stone-800">
                                Customer Profile
                              </h3>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                              {/* User Details */}
                              <div className="space-y-3">
                                <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                                  Personal Information
                                </h4>
                                <div className="space-y-2 text-sm sm:text-base">
                                  <p className="flex flex-col xs:flex-row xs:justify-between">
                                    <strong className="text-stone-700">
                                      Name:
                                    </strong>
                                    <span className="text-stone-600">
                                      {selectedCustomer.user.name}
                                    </span>
                                  </p>
                                  <p className="flex flex-col xs:flex-row xs:justify-between">
                                    <strong className="text-stone-700">
                                      Email:
                                    </strong>
                                    <span className="text-stone-600 break-all">
                                      {selectedCustomer.user.email}
                                    </span>
                                  </p>
                                  <p className="flex flex-col xs:flex-row xs:justify-between">
                                    <strong className="text-stone-700">
                                      Phone:
                                    </strong>
                                    <span className="text-stone-600">
                                      {selectedCustomer.user.phone}
                                    </span>
                                  </p>
                                  <p className="flex flex-col xs:flex-row xs:justify-between">
                                    <strong className="text-stone-700">
                                      Registered:
                                    </strong>
                                    <span className="text-stone-600 text-xs sm:text-sm">
                                      {new Date(
                                        selectedCustomer.user.createdAt
                                      ).toLocaleDateString()}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              {/* Addresses */}
                              <div className="space-y-3">
                                <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                                  Addresses
                                </h4>
                                {selectedCustomer.addresses.length ? (
                                  <div className="space-y-3">
                                    {selectedCustomer.addresses.map((addr) => (
                                      <div
                                        key={addr._id}
                                        className="bg-stone-50 rounded-lg p-3 border border-stone-200"
                                      >
                                        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                                          {addr.street}, {addr.city},{" "}
                                          {addr.state} - {addr.pincode}
                                        </p>
                                        <p className="text-xs text-stone-500 mt-1">
                                          Phone: {addr.phone}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-sm text-stone-500 italic">
                                    No addresses found.
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Orders Section */}
                            <div className="mt-4 sm:mt-6 pt-4 border-t border-stone-200">
                              <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                                Order History
                              </h4>
                              {selectedCustomer.orders.length ? (
                                <div className="space-y-3">
                                  {selectedCustomer.orders.map((order) => (
                                    <div
                                      key={order.id}
                                      className="bg-stone-50 rounded-lg p-3 sm:p-4 border border-stone-200"
                                    >
                                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-1 sm:space-y-0">
                                        <div className="flex-1">
                                          <p className="font-medium text-stone-800 text-sm sm:text-base">
                                            Order #{order.id}
                                          </p>
                                          <p className="text-xs sm:text-sm text-stone-600">
                                            Amount: ₹{order.total} • Status:{" "}
                                            {order.status} • Payment:{" "}
                                            {order.paymentStatus}
                                          </p>
                                        </div>
                                        <span className="text-xs text-stone-500 sm:ml-4 flex-shrink-0">
                                          {new Date(
                                            order.createdAt
                                          ).toLocaleDateString()}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-sm text-stone-500 italic">
                                  No orders found.
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Users className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
                  </div>
                  <p className="text-stone-600 text-sm sm:text-base">
                    No customers registered yet
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Analytics - Enhanced responsive design */}
        {activeTab === "analytics" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  Gallery Analytics
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Insights into your art business performance
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-4 sm:p-6 border border-emerald-200/50">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                      Total Orders
                    </h3>
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  </div>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-emerald-600">
                    {analytics.totalOrders || 0}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-4 sm:p-6 border border-amber-200/50">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                      Total Revenue
                    </h3>
                    <BarChart className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                  </div>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-600">
                    ₹{analytics.totalRevenue || 0}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-4 sm:p-6 border border-purple-200/50 sm:col-span-2 lg:col-span-1">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                      Featured Artist
                    </h3>
                    <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-purple-600 truncate">
                    {analytics.topArtist || "N/A"}
                  </p>
                </div>
              </div>

              {/* Additional Analytics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6">
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 sm:p-6 border border-blue-200/50">
                  <h3 className="font-semibold text-stone-800 text-sm sm:text-base mb-4">
                    Monthly Performance
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-600">This Month</span>
                      <span className="font-medium text-stone-800">
                        ₹{analytics.monthlyRevenue || 0}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-600">Orders</span>
                      <span className="font-medium text-stone-800">
                        {analytics.monthlyOrders || 0}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-rose-50 to-white rounded-xl p-4 sm:p-6 border border-rose-200/50">
                  <h3 className="font-semibold text-stone-800 text-sm sm:text-base mb-4">
                    Customer Insights
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-600">Total Customers</span>
                      <span className="font-medium text-stone-800">
                        {customers.length}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-600">New This Month</span>
                      <span className="font-medium text-stone-800">
                        {analytics.newCustomers || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Settings - Enhanced responsive design */}
        {activeTab === "settings" && (
          <Card>
            <CardContent>
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                  Admin Settings
                </h2>
                <p className="text-stone-600 text-sm sm:text-base">
                  Manage your gallery administration preferences
                </p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {/* Session Management */}
                <div className="bg-gradient-to-r from-red-50 to-white rounded-xl p-4 sm:p-6 border border-red-200/50">
                  <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
                    Session Management
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mb-4">
                    Logout from the admin dashboard and return to the main site.
                  </p>
                  <Button className="bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base px-4 sm:px-6 w-full sm:w-auto">
                    Logout from Dashboard
                  </Button>
                </div>

                {/* Account Settings */}
                <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-4 sm:p-6 border border-blue-200/50">
                  <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
                    Account Settings
                  </h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 w-full">
                        Change Password
                      </Button>
                      <Button className="bg-stone-600 hover:bg-stone-700 text-white text-sm px-4 py-2 w-full">
                        Update Profile
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Gallery Settings */}
                <div className="bg-gradient-to-r from-amber-50 to-white rounded-xl p-4 sm:p-6 border border-amber-200/50">
                  <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
                    Gallery Configuration
                  </h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Button className="bg-amber-600 hover:bg-amber-700 text-white text-sm px-4 py-2 w-full">
                        Gallery Settings
                      </Button>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white text-sm px-4 py-2 w-full">
                        Featured Artists
                      </Button>
                    </div>
                  </div>
                </div>

                {/* System Information */}
                <div className="bg-gradient-to-r from-stone-50 to-white rounded-xl p-4 sm:p-6 border border-stone-200/50">
                  <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
                    System Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-stone-600">Dashboard Version</p>
                      <p className="font-medium text-stone-800">v2.1.0</p>
                    </div>
                    <div>
                      <p className="text-stone-600">Last Updated</p>
                      <p className="font-medium text-stone-800">Dec 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
