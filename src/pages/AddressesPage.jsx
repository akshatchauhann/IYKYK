import React, { useEffect, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
import { MapPin, Phone, Home, Edit3, Trash2, Plus, Check } from "lucide-react";
=======
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Home, Edit3, Trash2, Plus, Check, X } from "lucide-react";
>>>>>>> d6a7a306bc9bef2bcc6910994c2df54a892fb3ae
=======
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Home,
  Edit3,
  Trash2,
  Plus,
  Check,
  X,
} from "lucide-react";
>>>>>>> a64b85310ed0e73fb9ccfe645d85a52d2cb900f1

const defaultFormData = {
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
};

const AddressesPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState(defaultFormData);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await fetch("http://localhost:5005/addresses", {
        credentials: "include",
      });
      const data = await res.json();
      setAddresses(data);
    } catch (error) {
      console.error("Failed to fetch addresses", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setFormData(defaultFormData);
    setIsEditing(false);
    setEditId(null);
    setIsFormVisible(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEditing
      ? `http://localhost:5005/addresses/${editId}`
      : "http://localhost:5005/addresses";
    const method = isEditing ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to save address");
      fetchAddresses();
      resetForm();
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  const startEdit = (address) => {
    setFormData({ ...address });
    setIsEditing(true);
    setEditId(address._id);
    setIsFormVisible(true);
  };

  const deleteAddress = async (id) => {
    try {
      const res = await fetch(`http://localhost:5005/addresses/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete address");
      fetchAddresses();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
<<<<<<< HEAD
<<<<<<< HEAD
    
    <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-4xl font-light text-gray-900 tracking-tight">
                Address Collection
              </h3>
              <p className="text-gray-600 mt-2 font-light">
                Manage your delivery destinations with elegance
              </p>
            </div>
            <button
              onClick={() => setIsFormVisible(!isFormVisible)}
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
            >
              <Plus size={20} />
              Add New Address
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Form Section */}
        {isFormVisible && (
          <div className="mb-16 animate-in slide-in-from-top-4 duration-300">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-8 py-6">
                <h2 className="text-2xl font-light text-white">
                  {isEditing ? "Edit Address" : "New Address"}
                </h2>
                <p className="text-gray-300 mt-1 font-light">
                  Complete the form below to save your address
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="p-8 space-y-8">
                {/* Primary Information */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Apartment, Suite, etc.
                    </label>
                    <input
                      type="text"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleChange}
                      placeholder="Optional"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        name="zip"
                        value={formData.zip}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Delivery Instructions */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                    Delivery Instructions
                  </label>
                  <textarea
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Optional delivery notes..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                  />
                </div>

                {/* Default Address Toggle */}
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isDefault"
                    name="isDefault"
                    checked={formData.isDefault}
                    onChange={handleChange}
                    className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
                  />
                  <label htmlFor="isDefault" className="text-sm font-medium text-gray-700">
                    Set as default address
                  </label>
                </div>

                {/* Form Actions */}
                <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all duration-200 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
                  >
                    <Check size={18} />
                    {isEditing ? "Update Address" : "Save Address"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Addresses Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-light text-gray-900">
              Saved Addresses
            </h2>
            <span className="text-sm text-gray-500 font-light">
              {addresses.length} {addresses.length === 1 ? 'address' : 'addresses'}
            </span>
          </div>
          
          {addresses.length === 0 ? (
            <div className="text-center py-16">
              <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No addresses yet</h3>
              <p className="text-gray-600 font-light">
                Add your first address to get started
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {addresses.map((addr) => (
                <div
                  key={addr._id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            <Home className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{addr.name}</h3>
                            {addr.isDefault && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                <Check size={12} />
                                Default
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-1 text-gray-600 font-light leading-relaxed">
                          <p>{addr.street}{addr.apartment && `, ${addr.apartment}`}</p>
                          <p>{addr.city}, {addr.state} {addr.zip}</p>
                          <p>{addr.country}</p>
                          {addr.phone && (
                            <p className="flex items-center gap-1 text-sm">
                              <Phone size={14} />
                              {addr.phone}
                            </p>
                          )}
                          {addr.instructions && (
                            <p className="text-sm italic text-gray-500 mt-2">
                              "{addr.instructions}"
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          onClick={() => startEdit(addr)}
                          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => deleteAddress(addr._id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
=======
=======
>>>>>>> a64b85310ed0e73fb9ccfe645d85a52d2cb900f1
    <main className="min-h-screen bg-stone-50">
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
              Address Collection
            </h1>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              Manage your delivery destinations with elegance and precision
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-20">
        {/* Header Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="font-serif text-2xl text-stone-800 mb-2">
              Saved Addresses
            </h2>
            <p className="text-stone-600 font-light">
              {addresses.length}{" "}
              {addresses.length === 1 ? "address" : "addresses"} in your
              collection
            </p>
          </div>

          <button
            onClick={() => setIsFormVisible(!isFormVisible)}
            className="flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-all duration-200 font-medium shadow-lg hover:shadow-xl rounded"
          >
            <Plus size={20} />
            <span>Add New Address</span>
          </button>
        </motion.div>

        {/* Form Section */}
        <AnimatePresence>
          {isFormVisible && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
              className="mb-16"
            >
              <div className="bg-white border border-stone-200 rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-stone-900 to-stone-800 px-8 py-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-light text-white">
                        {isEditing ? "Edit Address" : "New Address"}
                      </h3>
                      <p className="text-stone-300 mt-1 font-light">
                        Complete the form below to save your address
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      className="p-2 text-stone-300 hover:text-white hover:bg-stone-700 transition-colors rounded"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  {/* Primary Information */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4 w-4 text-stone-400" />
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                        Street Address
                      </label>
                      <input
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                        Apartment, Suite, etc.
                      </label>
                      <input
                        type="text"
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleChange}
                        placeholder="Optional"
                        className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                          State
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          name="zip"
                          value={formData.zip}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                        Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Delivery Instructions */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700 uppercase tracking-wider">
                      Delivery Instructions
                    </label>
                    <textarea
                      name="instructions"
                      value={formData.instructions}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Optional delivery notes..."
                      className="w-full px-4 py-3 border border-stone-300 rounded focus:ring-2 focus:ring-stone-800 focus:border-transparent transition-all duration-200 bg-stone-50 focus:bg-white resize-none"
                    />
                  </div>

                  {/* Default Address Toggle */}
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="isDefault"
                      name="isDefault"
                      checked={formData.isDefault}
                      onChange={handleChange}
                      className="w-4 h-4 text-stone-800 border-stone-300 rounded focus:ring-stone-800"
                    />
                    <label
                      htmlFor="isDefault"
                      className="text-sm font-medium text-stone-700"
                    >
                      Set as default address
                    </label>
                  </div>

                  {/* Form Actions */}
                  <div className="flex items-center justify-end space-x-4 pt-6 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 text-stone-700 bg-stone-100 hover:bg-stone-200 rounded transition-all duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
                    >
                      <Check size={18} />
                      {isEditing ? "Update Address" : "Save Address"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Addresses Grid */}
        <div className="space-y-6">
          {addresses.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center py-24"
            >
              <div className="w-24 h-24 mx-auto mb-8 bg-stone-200 rounded-full flex items-center justify-center">
                <MapPin className="w-12 h-12 text-stone-400" />
              </div>
              <h3 className="font-serif text-3xl text-stone-800 mb-4">
                No addresses yet
              </h3>
              <p className="text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
                Add your first address to get started with seamless deliveries
              </p>
              <button
                onClick={() => setIsFormVisible(true)}
                className="inline-flex items-center space-x-3 px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors rounded"
              >
                <Plus className="w-5 h-5" />
                <span>Add First Address</span>
              </button>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {addresses.map((addr, index) => (
                <motion.div
                  key={addr._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white border border-stone-200 hover:border-stone-300 transition-all duration-300 group hover:shadow-lg rounded overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-stone-100 rounded-full">
                            <Home className="h-5 w-5 text-stone-600" />
                          </div>
                          <div>
                            <h3 className="font-serif text-xl text-stone-800 mb-1">
                              {addr.name}
                            </h3>
                            {addr.isDefault && (
                              <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">
                                <Check size={12} />
                                Default Address
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1 text-stone-600 font-light leading-relaxed mb-4">
                          <p className="text-base">
                            {addr.street}
                            {addr.apartment && `, ${addr.apartment}`}
                          </p>
                          <p className="text-base">
                            {addr.city}, {addr.state} {addr.zip}
                          </p>
                          <p className="text-base">{addr.country}</p>
                          {addr.phone && (
                            <p className="flex items-center gap-2 text-sm mt-2 text-stone-500">
                              <Phone size={14} />
                              {addr.phone}
                            </p>
                          )}
                          {addr.instructions && (
                            <p className="text-sm italic text-stone-500 mt-3 bg-stone-50 p-3 rounded">
                              <span className="font-medium not-italic">
                                Instructions:
                              </span>{" "}
                              "{addr.instructions}"
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          onClick={() => startEdit(addr)}
                          className="flex items-center space-x-2 px-4 py-2 text-stone-600 hover:text-stone-900 hover:bg-stone-50 border border-stone-300 rounded transition-all duration-200"
                        >
                          <Edit3 size={16} />
                          <span className="text-sm">Edit</span>
                        </button>
                        <button
                          onClick={() => deleteAddress(addr._id)}
                          className="flex items-center space-x-2 px-4 py-2 text-stone-600 hover:text-red-600 hover:bg-red-50 border border-stone-300 hover:border-red-300 rounded transition-all duration-200"
                        >
                          <Trash2 size={16} />
                          <span className="text-sm">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Trust Section */}
        {addresses.length > 0 && (
          <div className="mt-24 pt-16 border-t border-stone-200">
            <div className="text-center mb-12">
              <h3 className="font-serif text-2xl text-stone-800 mb-4">
                Delivery Made Simple
              </h3>
              <p className="text-stone-600 max-w-2xl mx-auto">
                Manage multiple addresses for seamless deliveries to home,
                office, or anywhere you need
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: Home,
                  title: "Multiple Locations",
                  description:
                    "Save addresses for home, work, and other frequently used locations",
                },
                {
                  icon: MapPin,
                  title: "Precise Delivery",
                  description:
                    "Add detailed instructions to ensure accurate and smooth deliveries",
                },
                {
                  icon: Check,
                  title: "Default Settings",
                  description:
                    "Set your most-used address as default for faster checkout",
                },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-6 bg-stone-100 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-stone-600" />
                  </div>
                  <h4 className="font-medium text-stone-800 mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
<<<<<<< HEAD
>>>>>>> d6a7a306bc9bef2bcc6910994c2df54a892fb3ae
=======
>>>>>>> a64b85310ed0e73fb9ccfe645d85a52d2cb900f1
      </div>
    </main>
  );
};

export default AddressesPage;