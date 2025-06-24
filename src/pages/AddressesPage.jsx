import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Plus,
  Edit3,
  Trash2,
  Star,
  Home,
  Briefcase,
  Building,
  X,
  Save,
  Check,
  Phone,
  Mail,
  Copy,
  Shield,
  Clock,
  Truck,
} from "lucide-react";

const Addresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [formData, setFormData] = useState({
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

  const addressTypes = [
    { id: "home", name: "Home", icon: Home },
    { id: "work", name: "Work", icon: Briefcase },
    { id: "other", name: "Other", icon: Building },
  ];

  const countries = [
    "India",
    "United States",
    "Canada",
    "United Kingdom",
    "Australia",
  ];

  const token = sessionStorage.getItem("token");
  console.log(token);
  // Fetch addresses from backend
  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5005/addresses", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch addresses");
        }

        const data = await response.json();
        setAddresses(data);
      } catch (err) {
        console.error("Failed to fetch addresses", err);
        // You might want to show a toast or error message here
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchAddresses();
    }
  }, [token]);

  const getTypeIcon = (type) => {
    const typeConfig = addressTypes.find((t) => t.id === type);
    return typeConfig ? typeConfig.icon : Building;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const method = editingAddress ? "PUT" : "POST";
      const url = editingAddress
        ? `http://localhost:5005/addresses/${editingAddress._id}`
        : "http://localhost:5005/addresses";

      // Map frontend form data to backend expected format
      const backendData = {
        type: formData.type,
        name: formData.name,
        street: formData.street,
        apartment: formData.apartment,
        city: formData.city,
        state: formData.state,
        postalCode: formData.zip,
        country: formData.country,
        phone: formData.phone,
        instructions: formData.instructions,
        isDefault: formData.isDefault,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(backendData),
      });

      const savedAddress = await response.json();

      if (!response.ok) {
        throw new Error(savedAddress.message || "Failed to save address");
      }

      // Transform backend response to frontend format
      const transformedAddress = {
        id: savedAddress._id,
        type: savedAddress.type,
        name: savedAddress.name,
        street: savedAddress.street,
        apartment: savedAddress.apartment || "",
        city: savedAddress.city,
        state: savedAddress.state,
        zip: savedAddress.postalCode,
        country: savedAddress.country,
        phone: savedAddress.phone || "",
        isDefault: savedAddress.isDefault,
        instructions: savedAddress.instructions || "",
        created: savedAddress.createdAt
          ? savedAddress.createdAt.split("T")[0]
          : new Date().toISOString().split("T")[0],
        lastUsed: savedAddress.lastUsed || null,
        orderCount: savedAddress.orderCount || 0,
        verified: savedAddress.verified || false,
      };

      setAddresses((prev) => {
        const updated = formData.isDefault
          ? prev.map((addr) => ({ ...addr, isDefault: false }))
          : prev;

        if (editingAddress) {
          return updated.map((addr) =>
            addr.id === editingAddress.id ? transformedAddress : addr
          );
        }
        return [...updated, transformedAddress];
      });

      resetForm();
    } catch (err) {
      console.error("Failed to save address:", err);
      alert("Failed to save address. Please try again.");
    }
  };

  const resetForm = () => {
    setFormData({
      type: "home",
      name: "",
      company: "",
      street: "",
      apartment: "",
      city: "",
      state: "",
      zip: "",
      country: "",
      phone: "",
      email: "",
      instructions: "",
      isDefault: false,
    });
    setShowAddForm(false);
    setEditingAddress(null);
  };

  const startEdit = (address) => {
    setFormData({
      type: address.type,
      name: address.name,
      company: address.company || "",
      street: address.street,
      apartment: address.apartment || "",
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country,
      phone: address.phone || "",
      email: address.email || "",
      instructions: address.instructions || "",
      isDefault: address.isDefault,
    });
    setEditingAddress(address);
    setShowAddForm(true);
  };

  const deleteAddress = async (id) => {
    try {
      const response = await fetch(`http://localhost:5005/addresses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete address");
      }

      setAddresses((prev) => prev.filter((addr) => addr.id !== id));
      setShowDeleteConfirm(null);
    } catch (err) {
      console.error("Failed to delete address:", err);
      alert("Failed to delete address. Please try again.");
    }
  };

  const setAsDefault = async (id) => {
    try {
      const addressToUpdate = addresses.find((addr) => addr.id === id);
      if (!addressToUpdate) return;

      const backendData = {
        type: addressToUpdate.type,
        name: addressToUpdate.name,
        street: addressToUpdate.street,
        apartment: addressToUpdate.apartment,
        city: addressToUpdate.city,
        state: addressToUpdate.state,
        postalCode: addressToUpdate.zip,
        country: addressToUpdate.country,
        phone: addressToUpdate.phone,
        instructions: addressToUpdate.instructions,
        isDefault: true,
      };

      const response = await fetch(`http://localhost:5005/addresses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(backendData),
      });

      if (!response.ok) {
        throw new Error("Failed to set default address");
      }

      setAddresses((prev) =>
        prev.map((addr) => ({
          ...addr,
          isDefault: addr.id === id,
        }))
      );
    } catch (err) {
      console.error("Failed to set default address:", err);
      alert("Failed to set default address. Please try again.");
    }
  };

  const copyAddress = (address) => {
    const formatted = `${address.name}\n${address.street}${
      address.apartment ? ", " + address.apartment : ""
    }\n${address.city}, ${address.state} ${address.zip}\n${address.country}`;
    navigator.clipboard.writeText(formatted);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.div
            className="w-16 h-16 border-2 border-stone-300 border-t-stone-900 rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-stone-600 font-light text-lg">
            Loading your addresses...
          </p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-1/4 w-96 h-96 border border-stone-400 rotate-45 rounded-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-64 h-64 border border-stone-300 rotate-12 rounded-2xl"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-stone-500 -rotate-12 rounded-xl transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="container mx-auto px-6 max-w-6xl relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-px bg-amber-600 mx-auto mb-8"
            />

            <motion.h1
              className="font-serif text-6xl md:text-7xl font-extralight mb-8 text-stone-900 tracking-[-0.02em] leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Address Book
            </motion.h1>

            <motion.p
              className="text-xl text-stone-500 font-light max-w-2xl mx-auto leading-relaxed tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Manage your delivery destinations with elegance and precision
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-6 max-w-6xl pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-end justify-between mb-20 border-b border-stone-100 pb-8"
        >
          <div>
            <motion.h2
              className="font-serif text-3xl text-stone-900 mb-3 font-light tracking-wide"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Your Addresses
            </motion.h2>
            <motion.p
              className="text-stone-500 font-light text-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {addresses.length} carefully curated{" "}
              {addresses.length === 1 ? "location" : "locations"}
            </motion.p>
          </div>

          <motion.button
            onClick={() => setShowAddForm(true)}
            className="group relative flex items-center space-x-4 px-10 py-5 border border-stone-900 text-stone-900 overflow-hidden transition-all duration-700 hover:text-white"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="absolute inset-0 bg-stone-900 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out"></div>
            <Plus className="w-5 h-5 relative z-10 group-hover:rotate-90 transition-transform duration-500" />
            <span className="font-light tracking-wider relative z-10">
              Add Address
            </span>
          </motion.button>
        </motion.div>

        {addresses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center py-32"
          >
            <motion.div
              className="w-32 h-32 mx-auto mb-12 border border-stone-200 rounded-full flex items-center justify-center"
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <MapPin className="w-16 h-16 text-stone-300" />
            </motion.div>
            <h3 className="font-serif text-4xl text-stone-800 mb-6 font-light">
              No addresses yet
            </h3>
            <p className="text-stone-500 mb-12 max-w-md mx-auto leading-relaxed text-lg">
              Begin your collection with your first carefully curated
              destination.
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-12 py-5 border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white transition-all duration-500 font-light tracking-wider"
            >
              Create Your First Address
            </button>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {addresses.map((address, index) => {
              const TypeIcon = getTypeIcon(address.type);

              return (
                <motion.div
                  key={address.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="relative group"
                  onMouseEnter={() => setHoveredCard(address.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <motion.div
                    className="absolute inset-0 bg-stone-50 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    initial={false}
                  />

                  <div className="relative border border-stone-200 hover:border-stone-300 transition-all duration-700 p-10">
                    <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-stone-200 group-hover:border-stone-400 transition-colors duration-500"></div>
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-stone-200 group-hover:border-stone-400 transition-colors duration-500"></div>

                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-6 mb-8">
                          <motion.div
                            className="relative p-4 border border-stone-200 group-hover:border-stone-400 transition-all duration-500"
                            whileHover={{ rotate: 5 }}
                            transition={{ duration: 0.3 }}
                          >
                            <TypeIcon className="w-7 h-7 text-stone-600" />
                          </motion.div>
                          <div>
                            <h3 className="font-serif text-2xl text-stone-900 mb-2 font-light tracking-wide">
                              {address.type}
                            </h3>
                            <div className="flex items-center space-x-4">
                              {address.isDefault && (
                                <motion.span
                                  className="px-4 py-1 border border-amber-200 text-amber-800 text-xs tracking-widest flex items-center space-x-2"
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.3 }}
                                >
                                  <Star className="w-3 h-3 fill-current" />
                                  <span>PRIMARY</span>
                                </motion.span>
                              )}
                              {address.verified && (
                                <motion.span
                                  className="px-4 py-1 border border-stone-200 text-stone-700 text-xs tracking-widest flex items-center space-x-2"
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.3, delay: 0.1 }}
                                >
                                  <Check className="w-3 h-3" />
                                  <span>VERIFIED</span>
                                </motion.span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                          <div className="lg:col-span-2">
                            <div className="mb-6">
                              <p className="font-medium text-stone-900 mb-2 text-lg tracking-wide">
                                {address.name}
                              </p>
                              {address.company && (
                                <p className="text-stone-600 font-light italic">
                                  {address.company}
                                </p>
                              )}
                            </div>

                            <motion.div
                              className="text-stone-700 leading-loose mb-6 font-light text-lg"
                              initial={{ opacity: 0.8 }}
                              animate={{
                                opacity: hoveredCard === address.id ? 1 : 0.8,
                              }}
                              transition={{ duration: 0.3 }}
                            >
                              <p>{address.street}</p>
                              {address.apartment && <p>{address.apartment}</p>}
                              <p>
                                {address.city}, {address.state} {address.zip}
                              </p>
                              <p className="text-stone-500">
                                {address.country}
                              </p>
                            </motion.div>

                            {address.instructions && (
                              <motion.div
                                className="mb-8 p-6 border-l-2 border-stone-300 bg-stone-50/50"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                              >
                                <p className="text-stone-600 italic font-light">
                                  "{address.instructions}"
                                </p>
                              </motion.div>
                            )}

                            <div className="flex flex-wrap items-center gap-6 text-stone-500 mb-10">
                              {address.phone && (
                                <motion.div
                                  className="flex items-center space-x-3"
                                  whileHover={{ x: 5 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <Phone className="w-4 h-4" />
                                  <span className="font-light tracking-wide">
                                    {address.phone}
                                  </span>
                                </motion.div>
                              )}
                              {address.email && (
                                <motion.div
                                  className="flex items-center space-x-3"
                                  whileHover={{ x: 5 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <Mail className="w-4 h-4" />
                                  <span className="font-light tracking-wide">
                                    {address.email}
                                  </span>
                                </motion.div>
                              )}
                            </div>

                            <motion.div
                              className="space-y-4"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: 0.4 }}
                            >
                              <motion.button
                                onClick={() => startEdit(address)}
                                className="group w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-4 border border-stone-300 text-stone-700 hover:border-stone-600 hover:text-stone-900 transition-all duration-500 overflow-hidden relative"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Edit3 className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                                <span className="font-light tracking-wide">
                                  Edit Address
                                </span>
                              </motion.button>

                              <div className="flex flex-wrap gap-4">
                                <motion.button
                                  onClick={() => copyAddress(address)}
                                  className="flex items-center justify-center space-x-2 px-6 py-3 text-stone-600 hover:text-stone-900 transition-all duration-300 group"
                                  whileHover={{ y: -2 }}
                                  whileTap={{ y: 0 }}
                                >
                                  <Copy className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                                  <span className="font-light tracking-wide">
                                    Copy
                                  </span>
                                </motion.button>

                                {!address.isDefault && (
                                  <motion.button
                                    onClick={() => setAsDefault(address.id)}
                                    className="flex items-center justify-center space-x-2 px-6 py-3 text-amber-600 hover:text-amber-700 transition-all duration-300 group"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ y: 0 }}
                                  >
                                    <Star className="w-4 h-4 group-hover:fill-current transition-all duration-200" />
                                    <span className="font-light tracking-wide">
                                      Set as Primary
                                    </span>
                                  </motion.button>
                                )}

                                {addresses.length > 1 && (
                                  <motion.button
                                    onClick={() =>
                                      setShowDeleteConfirm(address.id)
                                    }
                                    className="flex items-center justify-center space-x-2 px-6 py-3 text-red-500 hover:text-red-700 transition-all duration-300 group"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ y: 0 }}
                                  >
                                    <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                                    <span className="font-light tracking-wide">
                                      Remove
                                    </span>
                                  </motion.button>
                                )}
                              </div>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-32 pt-20 border-t border-stone-100"
        >
          <div className="text-center mb-20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 1.2, delay: 1.2 }}
              className="h-[1px] bg-stone-300 mx-auto mb-8"
            />
            <h3 className="font-serif text-3xl text-stone-900 font-light tracking-wide">
              Trusted Delivery
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: Shield,
                title: "Secure",
                desc: "Your address information is encrypted and protected with bank-level security protocols.",
              },
              {
                icon: Clock,
                title: "Efficient",
                desc: "Streamlined checkout process with pre-validated shipping addresses for seamless transactions.",
              },
              {
                icon: Truck,
                title: "Reliable",
                desc: "Verified addresses ensure your precious items arrive safely and precisely on schedule.",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 + index * 0.2 }}
              >
                <motion.div
                  className="w-20 h-20 mx-auto mb-8 border border-stone-200 rounded-full flex items-center justify-center group-hover:border-stone-400 transition-colors duration-500"
                  whileHover={{
                    rotate: 360,
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-9 h-9 text-stone-600" />
                </motion.div>
                <h4 className="font-serif text-xl text-stone-900 mb-4 font-light tracking-wide">
                  {feature.title}
                </h4>
                <p className="text-stone-600 leading-relaxed font-light">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => resetForm()}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-10 border-b border-stone-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-3xl text-stone-900 font-light tracking-wide">
                      {editingAddress ? "Edit Address" : "New Address"}
                    </h3>
                    <p className="text-stone-500 mt-2 font-light">
                      {editingAddress
                        ? "Update your address details"
                        : "Add a new destination to your collection"}
                    </p>
                  </div>
                  <motion.button
                    onClick={resetForm}
                    className="p-3 hover:bg-stone-100 transition-colors duration-300 rounded-full"
                    whileHover={{ rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-10 space-y-10">
                <div>
                  <label className="block font-light text-stone-900 mb-8 text-lg tracking-wide">
                    Select Address Type
                  </label>
                  <div className="grid grid-cols-3 gap-6">
                    {addressTypes.map((type, index) => {
                      const Icon = type.icon;
                      return (
                        <motion.button
                          key={type.id}
                          type="button"
                          onClick={() => handleInputChange("type", type.id)}
                          className={`relative flex flex-col items-center space-y-6 p-8 border-2 transition-all duration-500 overflow-hidden group ${
                            formData.type === type.id
                              ? "border-stone-900 bg-stone-50"
                              : "border-stone-200 hover:border-stone-400"
                          }`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div
                            className={`absolute inset-0 transition-transform duration-700 ${
                              formData.type === type.id
                                ? "translate-y-0"
                                : "translate-y-full"
                            } bg-stone-900/5`}
                          ></div>
                          <Icon className="w-8 h-8 text-stone-600 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                          <span className="font-medium text-stone-700 relative z-10 tracking-wide">
                            {type.name}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                    />
                  </motion.div>
                </div>

                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.street}
                      onChange={(e) =>
                        handleInputChange("street", e.target.value)
                      }
                      className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                      Apartment, Suite, etc.
                    </label>
                    <input
                      type="text"
                      value={formData.apartment}
                      onChange={(e) =>
                        handleInputChange("apartment", e.target.value)
                      }
                      className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                    />
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 }}
                    >
                      <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) =>
                          handleInputChange("city", e.target.value)
                        }
                        className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 }}
                    >
                      <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) =>
                          handleInputChange("state", e.target.value)
                        }
                        placeholder="Enter your state"
                        className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                    >
                      <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.zip}
                        onChange={(e) =>
                          handleInputChange("zip", e.target.value)
                        }
                        className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                  >
                    <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                      Country *
                    </label>
                    <select
                      required
                      value={formData.country}
                      onChange={(e) =>
                        handleInputChange("country", e.target.value)
                      }
                      className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                    >
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                  >
                    <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  <label className="block font-light text-stone-900 mb-4 text-lg tracking-wide">
                    Delivery Instructions
                  </label>
                  <textarea
                    value={formData.instructions}
                    onChange={(e) =>
                      handleInputChange("instructions", e.target.value)
                    }
                    placeholder="Special instructions for seamless delivery..."
                    rows={4}
                    className="w-full px-6 py-4 border border-stone-300 focus:border-stone-900 focus:outline-none transition-all duration-300 text-lg font-light tracking-wide placeholder-stone-400 resize-none"
                  />
                </motion.div>

                <motion.div
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={formData.isDefault}
                    onChange={(e) =>
                      handleInputChange("isDefault", e.target.checked)
                    }
                    className="w-5 h-5 text-stone-900 border-stone-300 focus:ring-stone-900 transition-colors duration-300"
                  />
                  <label
                    htmlFor="isDefault"
                    className="text-stone-700 font-light text-lg tracking-wide cursor-pointer"
                  >
                    Set as primary address
                  </label>
                </motion.div>

                <motion.div
                  className="flex gap-6 pt-12 border-t border-stone-100"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                >
                  <motion.button
                    type="submit"
                    className="group relative flex items-center justify-center space-x-3 px-12 py-5 bg-stone-900 text-white overflow-hidden flex-1"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="absolute inset-0 bg-stone-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    <Save className="w-5 h-5 relative z-10" />
                    <span className="relative z-10 font-light tracking-wider">
                      {editingAddress ? "Update Address" : "Save Address"}
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={resetForm}
                    className="px-12 py-5 border border-stone-300 text-stone-700 hover:border-stone-600 hover:text-stone-900 transition-all duration-500 font-light tracking-wider"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{
                duration: 0.4,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="bg-white max-w-md w-full p-12 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <motion.div
                  className="w-20 h-20 mx-auto mb-8 border border-stone-200 rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Trash2 className="w-10 h-10 text-stone-600" />
                </motion.div>

                <motion.h3
                  className="font-serif text-2xl text-stone-900 mb-6 font-light tracking-wide"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  Remove Address
                </motion.h3>

                <motion.p
                  className="text-stone-600 mb-10 leading-relaxed font-light text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  Are you certain you wish to remove this address from your
                  collection? This action cannot be undone.
                </motion.p>

                <motion.div
                  className="flex gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <motion.button
                    onClick={() => deleteAddress(showDeleteConfirm)}
                    className="flex-1 px-8 py-4 bg-red-600 text-white hover:bg-red-700 transition-all duration-300 font-light tracking-wider"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Remove Address
                  </motion.button>
                  <motion.button
                    onClick={() => setShowDeleteConfirm(null)}
                    className="flex-1 px-8 py-4 border border-stone-300 text-stone-700 hover:border-stone-600 hover:text-stone-900 transition-all duration-300 font-light tracking-wider"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Addresses;
