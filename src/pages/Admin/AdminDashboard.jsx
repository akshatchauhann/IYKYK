/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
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
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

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
          }).then((res) => res.json()),
          // fetch(`${BASE_URL}/analytics`).then((res) => res.json()),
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
    formData.append("category", form.category.value);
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
      console.error("Add product error:", err);
      setError(err.message); // This will show the real error now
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
      {/* Header */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-900 shadow-2xl">
        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="font-light text-xl sm:text-2xl lg:text-3xl xl:text-4xl tracking-[0.2em] sm:tracking-[0.3em] lg:tracking-[0.4em] text-amber-100 mb-1 sm:mb-2 font-serif truncate">
                Gurugram Gallery of Art
              </h1>
              <p className="text-amber-200/80 text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.2em] font-light">
                ADMIN DASHBOARD
              </p>
            </div>

            {/* Desktop Actions */}
            <div className="hidden sm:flex items-center space-x-3 lg:space-x-4">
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

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="sm:hidden mt-4 pt-4 border-t border-amber-600/20">
              <div className="flex space-x-4">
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

      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {error && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm sm:text-base">
            {error}
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-gradient-to-br from-white to-amber-50/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-amber-100/50">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Total Orders
                </p>
                <p className="text-xl sm:text-2xl font-bold text-stone-800">
                  {analytics.totalOrders || 0}
                </p>
              </div>
              <div className="bg-amber-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-3">
                <Package className="w-4 h-4 sm:w-6 sm:h-6 text-amber-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-emerald-50/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-emerald-100/50">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Revenue
                </p>
                <p className="text-xl sm:text-2xl font-bold text-stone-800">
                  ₹{analytics.totalRevenue || 0}
                </p>
              </div>
              <div className="bg-emerald-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-3">
                <TrendingUp className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-blue-100/50">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Customers
                </p>
                <p className="text-xl sm:text-2xl font-bold text-stone-800">
                  {customers.length}
                </p>
              </div>
              <div className="bg-blue-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-3">
                <Users className="w-4 h-4 sm:w-6 sm:h-6 text-blue-700" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-purple-100/50 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-stone-600 text-xs sm:text-sm font-medium truncate">
                  Top Artist
                </p>
                <p className="text-base sm:text-lg font-semibold text-stone-800 truncate">
                  {analytics.topArtist || "N/A"}
                </p>
              </div>
              <div className="bg-purple-100 rounded-full p-2 sm:p-3 flex-shrink-0 ml-3">
                <ImageIcon className="w-4 h-4 sm:w-6 sm:h-6 text-purple-700" />
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultTab="addProduct">
          <TabsList>
            <TabsTrigger value="addProduct">
              <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden xs:inline">Add Artwork</span>
              <span className="xs:hidden">Add Product</span>
            </TabsTrigger>
            <TabsTrigger value="orders">
              <ClipboardList className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Orders</span>
              <span className="sm:hidden">Orders</span>
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Notifications</span>
              <span className="sm:hidden">Notif</span>
            </TabsTrigger>
            <TabsTrigger value="customers">
              <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Customers</span>
              <span className="sm:hidden">Users</span>
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Analytics</span>
              <span className="sm:hidden">Stats</span>
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Settings</span>
              <span className="sm:hidden">Set</span>
            </TabsTrigger>
          </TabsList>

          {/* Add Product */}
          <TabsContent value="addProduct">
            <Card>
              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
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
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-stone-700">
                        Product Name
                      </label>
                      <Input
                        name="name"
                        placeholder="Enter Product Name"
                        required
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
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Description
                    </label>
                    <textarea
                      name="description"
                      placeholder="Describe the artwork, its inspiration, and unique qualities..."
                      required
                      rows={1}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300 ease-out hover:border-amber-400/50 hover:bg-white resize-none text-sm sm:text-base"
                    />
                  </div>

                  {/* Category Field */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <Input
                      name="category"
                      placeholder="e.g., Abstract, Landscape, Portrait"
                      required
                      type="text"
                    />
                  </div>

                  {/* Stock Field */}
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
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="space-y-3 sm:space-y-4">
                    <label className="text-sm font-medium text-stone-700">
                      Artwork Image
                    </label>
                    <div className="border-2 border-dashed border-stone-300 rounded-xl p-0 sm:p-6 lg:p-8 text-center hover:border-black transition-colors duration-300">
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        className="hidden"
                        multiple // ✅ allow selecting multiple images
                      />

                      {imageFiles.length > 0 ? (
                        <div className="space-y-2 sm:space-y-3">
                          <div className="flex flex-wrap justify-center gap-3">
                            {previewUrls.map((url, idx) => (
                              <img
                                key={idx}
                                src={url}
                                alt={`Preview ${idx}`}
                                className="w-24 h-24 object-cover rounded-lg shadow"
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
                        <div className="space-y-2 sm:space-y-3">
                          <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto">
                            <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-stone-500" />
                          </div>
                          <div>
                            <p className="text-stone-700 font-medium mb-1 text-sm sm:text-base">
                              Upload artwork images
                            </p>
                            <p className="text-stone-500 text-xs sm:text-sm">
                              JPG, JPEG, PNG, or WEBP up to 10MB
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
          </TabsContent>

          {/* Orders */}
          <TabsContent value="orders">
            <Card>
              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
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
                        key={order._id || order.id}
                        className="bg-gradient-to-r from-white to-stone-50/50 rounded-xl p-4 sm:p-6 border border-stone-200/50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-stone-800 text-sm sm:text-base truncate">
                              Order #{order._id || order.id}
                            </h3>
                            <p className="text-stone-600 text-xs sm:text-sm mt-1">
                              Status: Processing
                            </p>
                          </div>
                          <div className="flex space-x-2 flex-shrink-0">
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm">
                              <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                              <span className="hidden xs:inline">View</span>
                            </Button>
                            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm">
                              <Edit className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                              <span className="hidden xs:inline">Edit</span>
                            </Button>
                          </div>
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
                      No active orders at the moment
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                    Order Notifications
                  </h2>
                  <p className="text-stone-600 text-sm sm:text-base">
                    Stay updated with customer activities
                  </p>
                </div>

                {notifications.length ? (
                  <div className="space-y-3 sm:space-y-4">
                    {notifications.map((notif) => (
                      <div
                        key={notif._id || notif.orderId}
                        className="bg-gradient-to-r from-amber-50 to-white rounded-xl p-4 sm:p-6 border border-amber-200/50"
                      >
                        <div className="flex items-start space-x-3 sm:space-x-4">
                          <div className="bg-amber-100 rounded-full p-1.5 sm:p-2 flex-shrink-0">
                            <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                              New Order #{notif.orderId}
                            </h3>
                            <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                              Customer: {notif.user}
                            </p>
                            <p className="text-stone-600 text-xs sm:text-sm truncate">
                              Delivery Address: {notif.address}
                            </p>
                          </div>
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
          </TabsContent>

          {/* Customers */}
          <TabsContent value="customers">
            <Card>
              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                    Customer Directory
                  </h2>
                  <p className="text-stone-600 text-sm sm:text-base">
                    Manage your art collectors and enthusiasts
                  </p>
                </div>
                {customers.length ? (
                  <div className="space-y-3 sm:space-y-4">
                    {customers.map((cust) => (
                      <div
                        key={cust._id || cust.email}
                        className="bg-gradient-to-r from-white to-blue-50/10 rounded-xl p-4 sm:p-6 border border-blue-200/50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                          <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                            <div className="bg-blue-100 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
                              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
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
                          <Button
                            onClick={() => fetchCustomerProfile(cust._id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm flex-shrink-0"
                          >
                            View Profile
                          </Button>
                        </div>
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
                )}{" "}
                {selectedCustomer && (
                  <div className="mt-6 p-4 sm:p-6 bg-white rounded-xl shadow-lg border border-stone-200">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-semibold text-stone-800">
                        Customer Profile
                      </h3>
                      <Button
                        onClick={() => setSelectedCustomer(null)}
                        className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-3 py-1.5 text-sm"
                      >
                        Close
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p>
                          <strong>Name:</strong> {selectedCustomer.user.name}
                        </p>
                        <p>
                          <strong>Email:</strong> {selectedCustomer.user.email}
                        </p>
                        <p>
                          <strong>Phone:</strong> {selectedCustomer.user.phone}
                        </p>
                        <p>
                          <strong>Registered On:</strong>{" "}
                          {new Date(
                            selectedCustomer.user.createdAt
                          ).toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mt-2 mb-1">Addresses:</h4>
                        {selectedCustomer.addresses.length ? (
                          <ul className="list-disc list-inside text-sm text-stone-700">
                            {selectedCustomer.addresses.map((addr) => (
                              <li key={addr._id}>
                                {addr.street}, {addr.city}, {addr.state} -{" "}
                                {addr.pincode} ({addr.phone})
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-stone-500">
                            No addresses found.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Orders:</h4>
                      {selectedCustomer.orders.length ? (
                        <ul className="divide-y divide-stone-200">
                          {selectedCustomer.orders.map((order) => (
                            <li
                              key={order.id}
                              className="py-2 text-sm text-stone-700"
                            >
                              <strong>Order #{order.id}</strong> – ₹
                              {order.total} – {order.status},{" "}
                              {order.paymentStatus}
                              <br />
                              <span className="text-xs text-stone-500">
                                Placed on{" "}
                                {new Date(order.createdAt).toLocaleString()}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-stone-500">
                          No orders found.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <Card>
              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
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
                    <p className="text-2xl sm:text-3xl font-bold text-emerald-600">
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
                    <p className="text-2xl sm:text-3xl font-bold text-amber-600">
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings">
            <Card>
              <CardContent>
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
                    Admin Settings
                  </h2>
                  <p className="text-stone-600 text-sm sm:text-base">
                    Manage your gallery administration preferences
                  </p>
                </div>

                <div className="space-y-4 sm:space-y-6">
                  <div className="bg-gradient-to-r from-red-50 to-white rounded-xl p-4 sm:p-6 border border-red-200/50">
                    <h3 className="font-semibold text-stone-800 mb-3 sm:mb-4 text-sm sm:text-base">
                      Session Management
                    </h3>
                    <Button className="bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base px-4 sm:px-6">
                      Logout from Dashboard
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
