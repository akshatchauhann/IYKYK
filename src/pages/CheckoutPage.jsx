import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../components/common/Addtocart";
import { Link } from "react-router-dom";

import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Lock,
  MapPin,
  CreditCard,
  Package,
  CheckCircle,
  Edit,
  Plus,
  X,
  Trash2,
  Save,
} from "lucide-react";

const Checkout = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [addressForm, setAddressForm] = useState({
    type: "home",
    name: "",
    street: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
    phone: "",
    instructions: "",
    isDefault: false,
  });

  // Remove any usage of zipCode and replace with zip in openEditForm and other places

  const { getCart } = useCart();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cart = await getCart(); // fetch from backend
        setCartItems(cart.items || []);
      } catch (err) {
        console.error("Error fetching cart:", err.message);
      }
    };

    fetchCart();
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * (item.quantity || 1),
    0
  );

  const shipping = 0; // Default shipping cost, update as needed
  const tax = subtotal * 0.1; // Example tax calculation at 10%
  const total = subtotal + shipping + tax;

  const selectedAddress = savedAddresses.find(
    (addr) => addr._id === selectedAddressId
  );

  // Address management functions
  const handleAddAddress = async () => {
    try {
      const res = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/addresses",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(addressForm),
        }
      );

      if (res.ok) {
        const newAddress = await res.json();
        setSavedAddresses((prev) => [...prev, newAddress]);
        setShowAddressForm(false);
        setAddressForm({
          type: "home",
          name: "",
          street: "",
          apartment: "",
          city: "",
          state: "",
          zip: "",
          country: "India",
          phone: "",
          instructions: "",
          isDefault: false,
        });
        showNotification("Address added successfully!", "success");
      } else {
        showNotification("Failed to add address", "error");
      }
    } catch (err) {
      showNotification("Error adding address", "error");
    }
  };

  const handleEditAddress = async () => {
    try {
      const res = await fetch(
        `https://gurugramartco-156182032376.asia-south2.run.app/addresses/${editingAddress._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(addressForm),
        }
      );

      if (res.ok) {
        const updatedAddress = await res.json();
        setSavedAddresses((prev) =>
          prev.map((addr) =>
            addr._id === editingAddress._id ? updatedAddress : addr
          )
        );
        setEditingAddress(null);
        setShowAddressForm(false);
        setAddressForm({
          type: "home",
          name: "",
          street: "",
          apartment: "",
          city: "",
          state: "",
          zip: "",
          country: "India",
          phone: "",
          instructions: "",
          isDefault: false,
        });
        showNotification("Address updated successfully!", "success");
      } else {
        showNotification("Failed to update address", "error");
      }
    } catch (err) {
      showNotification("Error updating address", "error");
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      const res = await fetch(
        `https://gurugramartco-156182032376.asia-south2.run.app/addresses/${addressId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (res.ok) {
        setSavedAddresses((prev) =>
          prev.filter((addr) => addr._id !== addressId)
        );
        if (selectedAddressId === addressId) {
          setSelectedAddressId(null);
        }
        showNotification("Address deleted successfully!", "success");
      } else {
        showNotification("Failed to delete address", "error");
      }
    } catch (err) {
      showNotification("Error deleting address", "error");
    }
  };

  const openEditForm = (address) => {
    setEditingAddress(address);
    setAddressForm({
      name: address.name || "",
      street: address.street || "",
      city: address.city || "",
      state: address.state || "",
      country: address.country || "India",
      zip: address.zip || "",
      phone: address.phone || "",
      type: address.type || "home",
      instructions: address.instructions || "",
      isDefault: address.isDefault,
    });
    setShowAddressForm(true);
  };

  const closeAddressForm = () => {
    setShowAddressForm(false);
    setEditingAddress(null);
    setAddressForm({
      type: "home",
      name: "",
      street: "",
      apartment: "",
      city: "",
      state: "",
      zip: "",
      country: "India",
      phone: "",
      instructions: "",
      isDefault: false,
    });
  };

  // Notification system
  const showNotification = (message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    // Fetch addresses
    const fetchAddresses = async () => {
      try {
        const res = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/addresses",
          {
            credentials: "include",
          }
        );

        if (!res.ok) throw new Error("Failed to fetch addresses");
        const data = await res.json();
        setSavedAddresses(data || []);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setLoadingAddresses(false);
      }
    };

    fetchAddresses();
  }, []);

  const handlePlaceOrder = async () => {
    const orderPayload = {
      addressId: selectedAddressId,
      items: cartItems,
      total,
      paymentMethod,
    };

    if (paymentMethod === "cod") {
      const res = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/payments/cod",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(orderPayload),
        }
      );
      if (res.ok) showNotification("✅ Order placed via COD!", "success");
    } else {
      // Use init order API to get orderId
      const initRes = await fetch(
        "https://gurugramartco-156182032376.asia-south2.run.app/orders/init",
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (!initRes.ok) {
        showNotification("Failed to initialize order", "error");
        return;
      }

      const initData = await initRes.json();
      const orderId = initData.orderId;

      // Use existing create order API with the orderId from init API
      const createOrderRes = await fetch(
        `https://gurugramartco-156182032376.asia-south2.run.app/payments/create/${orderId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            amount: total,
            items: cartItems.map((item) => ({
              product: item.product._id,
              quantity: item.quantity || 1,
            })),
          }),
        }
      );

      if (!createOrderRes.ok) {
        showNotification("Failed to create Razorpay order", "error");
        return;
      }

      const createOrderData = await createOrderRes.json();

      if (createOrderData && createOrderData.razorpayOrder) {
        const keyRes = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/payments/key"
        );
        const keyData = await keyRes.json();
        const razorpayKey = keyData.key || "YOUR_RAZORPAY_KEY";

        const options = {
          key: razorpayKey,
          amount: createOrderData.razorpayOrder.amount,
          currency: createOrderData.razorpayOrder.currency,
          name: "Art Store",
          description: "Order Payment",
          order_id: createOrderData.razorpayOrder.id,
          handler: function (response) {
            fetch(
              "https://gurugramartco-156182032376.asia-south2.run.app/payments/verify",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  orderDetails: orderPayload,
                }),
              }
            ).then(() => showNotification("🎉 Payment Success!", "success"));
          },
          theme: { color: "#f59e0b" },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    }
  };

  const stepIndicators = [
    { number: 1, title: "Shipping", icon: MapPin },
    //   { number: 2, title: "Payment", icon: CreditCard },
    //   { number: 3, title: "Review", icon: Package },
    //
  ];

  const getStepStyle = (stepNumber) => {
    if (activeStep > stepNumber) {
      // Completed steps - dark stone with checkmark
      return "bg-stone-900 text-white";
    } else if (activeStep === stepNumber) {
      // Current active step - amber
      return "bg-amber-600 text-white";
    } else {
      // Future steps - light gray
      return "bg-stone-200 text-stone-500";
    }
  };

  const getConnectorStyle = (stepNumber) => {
    if (activeStep > stepNumber) {
      return "bg-stone-900";
    } else {
      return "bg-stone-300";
    }
  };

  const getStepTextStyle = (stepNumber) => {
    if (activeStep >= stepNumber) {
      return "text-stone-800";
    } else {
      return "text-stone-500";
    }
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-6 py-3 rounded-lg shadow-lg text-white ${
                notification.type === "success" ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {notification.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/10 to-stone-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
              Checkout
            </h1>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Complete your purchase securely
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-20">
        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center space-x-4 sm:space-x-6 md:space-x-8 lg:space-x-16">
            {stepIndicators.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 ${getStepStyle(
                      step.number
                    )}`}
                  >
                    {activeStep > step.number ? (
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                    ) : (
                      <step.icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                    )}
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-light ${getStepTextStyle(
                      step.number
                    )}`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < stepIndicators.length - 1 && (
                  <div
                    className={`w-8 sm:w-12 lg:w-16 h-px mx-2 sm:mx-3 lg:mx-4 transition-all duration-300 ${getConnectorStyle(
                      step.number
                    )}`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Address Selection */}
              {activeStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white border border-stone-200 rounded-lg shadow-sm p-8"
                >
                  <div className="flex items-center space-x-3 mb-8">
                    <MapPin className="w-6 h-6 text-stone-600" />
                    <h2 className="font-serif text-2xl text-stone-800 font-light">
                      Shipping Address
                    </h2>
                  </div>

                  {loadingAddresses ? (
                    <div className="text-center py-8">
                      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-stone-900"></div>
                      <p className="mt-4 text-stone-600 font-light">
                        Loading addresses...
                      </p>
                    </div>
                  ) : fetchError ? (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                      <p className="text-red-600 font-light">
                        Error: {fetchError}
                      </p>
                    </div>
                  ) : savedAddresses.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-stone-600 font-light mb-4">
                        No saved addresses found.
                      </p>
                      <button
                        onClick={() => setShowAddressForm(true)}
                        className="inline-flex items-center space-x-2 px-6 py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded-lg font-light"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Address</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between items-center mb-6">
                        <p className="text-stone-600 font-light">
                          Choose a shipping address
                        </p>
                        <button
                          onClick={() => setShowAddressForm(true)}
                          className="inline-flex items-center space-x-2 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded-lg font-light text-sm"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Address</span>
                        </button>
                      </div>

                      <div className="space-y-4">
                        {savedAddresses.map((addr, index) => (
                          <motion.div
                            key={addr._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className={`border rounded-lg p-6 cursor-pointer transition-all duration-300 ${
                              selectedAddressId === addr._id
                                ? "border-amber-600 bg-amber-50 shadow-md"
                                : "border-stone-200 hover:border-stone-300 hover:shadow-sm"
                            }`}
                            onClick={() => setSelectedAddressId(addr._id)}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-3">
                                  <div
                                    className={`w-4 h-4 rounded-full border-2 transition-colors ${
                                      selectedAddressId === addr._id
                                        ? "border-amber-600 bg-amber-600"
                                        : "border-stone-300"
                                    }`}
                                  >
                                    {selectedAddressId === addr._id && (
                                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                                    )}
                                  </div>
                                  <h3 className="font-serif text-lg text-stone-800 font-light">
                                    {addr.name || addr.type}
                                  </h3>
                                </div>
                                <div className="ml-7 space-y-1 text-stone-600 font-light">
                                  <p>{addr.street}</p>
                                  <p>
                                    {addr.city}, {addr.state} {addr.zipCode}
                                  </p>
                                  <p>{addr.phone}</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditForm(addr);
                                  }}
                                  className="p-2 text-stone-400 hover:text-stone-600 transition-colors"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteAddress(addr._id);
                                  }}
                                  className="p-2 text-red-400 hover:text-red-600 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </>
                  )}

                  <div className="flex justify-end mt-8">
                    <motion.button
                      className="bg-stone-900 text-white px-8 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed font-light tracking-wide flex items-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={!selectedAddressId}
                      onClick={async () => {
                        try {
                          // Fetch Razorpay key from backend
                          const keyRes = await fetch(
                            "https://gurugramartco-156182032376.asia-south2.run.app/payments/key"
                          );
                          const keyData = await keyRes.json();
                          const razorpayKey =
                            keyData.key || "YOUR_RAZORPAY_KEY";

                          // Create order in backend
                          const orderRes = await fetch(
                            "https://gurugramartco-156182032376.asia-south2.run.app/orders",
                            {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              credentials: "include",
                              body: JSON.stringify({
                                items: cartItems.map((item) => ({
                                  product: item.product._id,
                                  quantity: item.quantity || 1,
                                })),
                                shippingAddress: {
                                  fullName:
                                    selectedAddress?.name ||
                                    selectedAddress?.nickname ||
                                    selectedAddress?.type ||
                                    "",
                                  mobile: selectedAddress?.phone || "",
                                  pin: selectedAddress?.zip || "",
                                  address: selectedAddress?.street || "",
                                  city: selectedAddress?.city || "",
                                  state: selectedAddress?.state || "",
                                  country: selectedAddress?.country || "India",
                                },
                              }),
                            }
                          );

                          if (!orderRes.ok) {
                            showNotification("Failed to create order", "error");
                            return;
                          }

                          const orderData = await orderRes.json();
                          const orderId = orderData.order._id;

                          // Create Razorpay order on backend
                          const res = await fetch(
                            `https://gurugramartco-156182032376.asia-south2.run.app/payments/create/${orderId}`,
                            {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              credentials: "include",
                              body: JSON.stringify({
                                amount: total,
                                items: cartItems,
                              }),
                            }
                          );

                          if (!res.ok) {
                            showNotification(
                              "Failed to create Razorpay order",
                              "error"
                            );
                            return;
                          }

                          const data = await res.json();

                          if (data && data.razorpayOrder) {
                            const options = {
                              key: razorpayKey,
                              amount: data.razorpayOrder.amount,
                              currency: data.razorpayOrder.currency,
                              name: "Art Store",
                              description: "Order Payment",
                              order_id: data.razorpayOrder.id,
                              handler: function (response) {
                                fetch(
                                  "https://gurugramartco-156182032376.asia-south2.run.app/payments/verify",
                                  {
                                    method: "POST",
                                    headers: {
                                      "Content-Type": "application/json",
                                    },
                                    credentials: "include",
                                    body: JSON.stringify({
                                      razorpay_order_id:
                                        response.razorpay_order_id,
                                      razorpay_payment_id:
                                        response.razorpay_payment_id,
                                      razorpay_signature:
                                        response.razorpay_signature,
                                      orderDetails: {
                                        orderId,
                                        items: cartItems,
                                        total,
                                      },
                                    }),
                                  }
                                ).then(async () => {
                                  // ✅ Clear the cart after successful payment
                                  await fetch(
                                    "https://gurugramartco-156182032376.asia-south2.run.app/cart/clear",
                                    {
                                      method: "DELETE",
                                      credentials: "include",
                                    }
                                  );

                                  // Update frontend state
                                  setCartItems([]);
                                  setActiveStep(2);
                                  showNotification(
                                    "🎉 Payment Success!",
                                    "success"
                                  );
                                });
                              },
                              theme: { color: "#f59e0b" },
                            };
                            const rzp = new window.Razorpay(options);
                            rzp.open();
                          }
                        } catch (error) {
                          showNotification("Error initiating payment", "error");
                        }
                      }}
                    >
                      Continue to Payment
                      <ArrowRight className="w-3 h-3" />
                    </motion.button>
                  </div>
                </motion.div>
              )}
              {/* Shipping Address */}

              {activeStep === 2 && (
                <div className="pt-7 mb-6">
                  <div className="flex flex-col items-start">
                    <h1 className="font-serif text-5xl text-stone-800 font-light mb-6">
                      Your order has been successfully placed.
                    </h1>

                    <div className="flex gap-4 mt-10">
                      <Link
                        to="/"
                        className="inline-flex items-center justify-center space-x-2 px-6 py-3 border bg-stone-900 text-white hover:bg-stone-100 hover:text-stone-900 border-stone-300 transition-all duration-300 rounded font-light tracking-wide text-sm"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        <span>Home</span>
                      </Link>

                      <Link
                        to="/orders"
                        className="inline-flex items-center space-x-1 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-100 hover:border-stone-900 transition-all duration-300 rounded font-light text-sm"
                      >
                        <span>My Orders</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>

          {activeStep === 2 && (
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-r from-stone-700 to-stone-900
              text-white border border-stone-500 rounded-lg shadow-sm p-8 h-fit sticky top-8 flex flex-col items-center text-center"
              >
                {/* Big Cart Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-16 h-16 mb-4 mt-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="white"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007 17h12M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
                  />
                </svg>

                <h3 className="font-serif text-2xl font-light pt-6 mb-5">
                  Order Placed
                </h3>
                <p className="text-sm font-light mb-6">
                  Thank you for shopping with us <br /> we look forward to
                  seeing you again!
                </p>
              </motion.div>
            </div>
          )}

          {/* Order Summary Sidebar */}
          {activeStep !== 2 && (
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white border border-stone-200 rounded-lg shadow-sm p-8 h-fit sticky top-8"
              >
                <h2 className="font-serif text-2xl text-stone-800 mb-6 font-light">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {/* Product list */}
                  <div className="mb-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.product._id}
                        className="flex justify-between text-stone-700 font-light text-sm"
                      >
                        <span>
                          {item.product.name} x {item.quantity || 1}
                        </span>
                        <span>
                          $
                          {(item.product.price * (item.quantity || 1)).toFixed(
                            2
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between text-stone-600 font-light">
                    <span>
                      Subtotal ({cartItems.length}{" "}
                      {cartItems.length === 1 ? "item" : "items"})
                    </span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-stone-600 font-light">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : `${shipping}`}</span>
                  </div>

                  <div className="flex justify-between text-stone-600 font-light">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>

                  <div className="border-t border-stone-200 pt-4">
                    <div className="flex justify-between font-serif text-xl text-stone-800">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3 ">
                    <Lock className="w-5 h-5 text-green-600" />
                    <span className="font-serif text-lg text-stone-800 font-light ">
                      Secure Checkout
                    </span>
                  </div>
                  <p className="text-xs text-stone-600font-light leading-relaxed">
                    Your payment information is encrypted and secure. We never
                    store your payment details.
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </div>

        {/* Address Form Modal */}
        <AnimatePresence>
          {showAddressForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={closeAddressForm}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-2xl text-stone-800 font-light">
                    {editingAddress ? "Edit Address" : "Add New Address"}
                  </h3>
                  <button
                    onClick={closeAddressForm}
                    className="p-2 text-stone-400 hover:text-stone-600 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-light text-stone-700 mb-2">
                      Address Nickname
                    </label>
                    <input
                      type="text"
                      value={addressForm.nickname}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          nickname: e.target.value,
                        }))
                      }
                      placeholder="Home, Office, etc."
                      className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-stone-700 mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={addressForm.street}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          street: e.target.value,
                        }))
                      }
                      placeholder="123 Main Street"
                      className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-light text-stone-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        value={addressForm.city}
                        onChange={(e) =>
                          setAddressForm((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        placeholder="New York"
                        className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-light text-stone-700 mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        value={addressForm.state}
                        onChange={(e) =>
                          setAddressForm((prev) => ({
                            ...prev,
                            state: e.target.value,
                          }))
                        }
                        placeholder="NY"
                        className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-light text-stone-700 mb-2">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={addressForm.zip}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          zip: e.target.value,
                        }))
                      }
                      placeholder="10001"
                      className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-stone-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={addressForm.phone}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="(555) 123-4567"
                      className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-stone-700 mb-2">
                      Address Type
                    </label>
                    <select
                      value={addressForm.type}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          type: e.target.value,
                        }))
                      }
                      className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                    >
                      <option value="home">Home</option>
                      <option value="work">Work</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="flex space-x-4 mt-8">
                  <button
                    onClick={closeAddressForm}
                    className="flex-1 px-6 py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded-lg font-light"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={
                      editingAddress ? handleEditAddress : handleAddAddress
                    }
                    className="flex-1 bg-stone-900 text-white px-6 py-3 rounded-lg hover:bg-stone-800 transition-all duration-300 flex items-center justify-center space-x-2 font-light"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingAddress ? "Update" : "Save"} Address</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};

export default Checkout;
