import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Heart,
  Plus,
  Minus,
  ArrowLeft,
  Shield,
  Truck,
  Clock,
  Gift,
  CreditCard,
  Lock,
  CheckCircle,
  Tag,
  X,
  Info,
  Star,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [savedItems, setSavedItems] = useState(new Set());
  const [showItemDetails, setShowItemDetails] = useState(null);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const savings = cartItems.reduce((total, item) => {
    if (item.originalPrice) {
      return total + (item.originalPrice - item.price) * item.quantity;
    }
    return total;
  }, 0);

  const promoDiscount = appliedPromo
    ? appliedPromo.type === "percentage"
      ? subtotal * appliedPromo.discount
      : appliedPromo.discount
    : 0;

  const shipping =
    subtotal > 1000 ||
    (appliedPromo && appliedPromo.description.includes("Free shipping"))
      ? 0
      : 50;
  const tax = (subtotal - promoDiscount) * 0.08; // 8% tax
  const total = subtotal - promoDiscount + shipping + tax;

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const saveForLater = (item) => {
    setSavedItems((prev) => new Set([...prev, item.id]));
    removeItem(item.id);
  };

  const applyPromoCode = () => {
    const code = promoCode.toUpperCase();
    if (promoCodes[code]) {
      setAppliedPromo(promoCodes[code]);
      setPromoCode("");
      setShowPromoInput(false);
    } else {
      // Handle invalid promo code
      alert("Invalid promo code");
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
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
              Your Cart
            </h1>

            <p className="text-xl text-stone-600 font-light leading-relaxed">
              Curated pieces ready for your collection
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-16">
        {cartItems.length === 0 ? (
          /* Empty Cart State */
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center py-20"
          >
            <div className="max-w-md mx-auto">
              <ShoppingBag className="w-24 h-24 text-stone-300 mx-auto mb-8" />
              <h2 className="font-serif text-3xl text-stone-800 mb-4">
                Your cart is empty
              </h2>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Discover our curated collection of masterpieces and add them to
                your cart.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center space-x-3 px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-all duration-500 group"
              >
                <span className="font-light tracking-wider">
                  Explore Collection
                </span>
                <ArrowLeft className="w-5 h-5 rotate-180 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-between"
              >
                <h2 className="font-serif text-2xl text-stone-800">
                  Shopping Cart ({cartItems.length}{" "}
                  {cartItems.length === 1 ? "item" : "items"})
                </h2>
                <Link
                  to="/shop"
                  className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span className="font-light">Continue Shopping</span>
                </Link>
              </motion.div>

              {/* Cart Items List */}
              <div className="space-y-6">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-lg border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-500"
                  >
                    <div className="p-8">
                      <div className="flex flex-col md:flex-row md:items-start space-y-6 md:space-y-0 md:space-x-8">
                        {/* Image */}
                        <div className="relative group">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full md:w-48 h-48 object-cover rounded-lg"
                          />
                          <button
                            onClick={() => setShowItemDetails(item.id)}
                            className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
                          >
                            <Eye className="w-6 h-6 text-white" />
                          </button>
                          {item.originalPrice && (
                            <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 text-xs tracking-wider rounded">
                              SALE
                            </div>
                          )}
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 space-y-4">
                          <div>
                            <h3 className="font-serif text-xl text-stone-800 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-stone-600 mb-1">
                              by {item.artist}
                            </p>
                            <p className="text-sm text-stone-500">
                              {item.medium} • {item.year}
                            </p>
                            <p className="text-sm text-stone-500">
                              {item.dimensions}
                            </p>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
                              {item.category}
                            </span>
                            {item.inStock ? (
                              <span className="flex items-center space-x-1 text-green-600 text-sm">
                                <CheckCircle className="w-4 h-4" />
                                <span>In Stock</span>
                              </span>
                            ) : (
                              <span className="flex items-center space-x-1 text-red-600 text-sm">
                                <Clock className="w-4 h-4" />
                                <span>Back Order</span>
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-stone-600 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>

                          <div className="flex items-center text-sm text-stone-500">
                            <Truck className="w-4 h-4 mr-2" />
                            <span>
                              Estimated delivery: {item.estimatedDelivery}
                            </span>
                          </div>
                        </div>

                        {/* Price and Controls */}
                        <div className="md:text-right space-y-4 md:min-w-[180px]">
                          <div>
                            <div className="flex items-center justify-between md:justify-end md:flex-col md:items-end space-x-2 md:space-x-0">
                              <span className="text-2xl font-serif text-stone-800">
                                ${item.price.toLocaleString()}
                              </span>
                              {item.originalPrice && (
                                <span className="text-lg text-stone-500 line-through">
                                  ${item.originalPrice.toLocaleString()}
                                </span>
                              )}
                            </div>
                            {item.quantity > 1 && (
                              <p className="text-sm text-stone-600 mt-1">
                                ${(item.price * item.quantity).toLocaleString()}{" "}
                                total
                              </p>
                            )}
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between md:justify-end">
                            <div className="flex items-center space-x-3 border border-stone-200 rounded-lg p-1">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                className="w-8 h-8 flex items-center justify-center hover:bg-stone-100 rounded transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-8 text-center font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="w-8 h-8 flex items-center justify-center hover:bg-stone-100 rounded transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-2">
                            <button
                              onClick={() => saveForLater(item)}
                              className="flex items-center space-x-1 px-3 py-2 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition-colors text-sm"
                            >
                              <Heart className="w-4 h-4" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="flex items-center space-x-1 px-3 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-lg border border-stone-100 p-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-4 bg-amber-100 rounded-full">
                      <Shield className="w-8 h-8 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-stone-800 mb-1">
                        Authenticity Guaranteed
                      </h3>
                      <p className="text-sm text-stone-600">
                        Certificate of authenticity included
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-4 bg-blue-100 rounded-full">
                      <Truck className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-stone-800 mb-1">
                        Secure Shipping
                      </h3>
                      <p className="text-sm text-stone-600">
                        Professional packaging & insurance
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-4 bg-green-100 rounded-full">
                      <Gift className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-stone-800 mb-1">
                        30-Day Returns
                      </h3>
                      <p className="text-sm text-stone-600">
                        Easy returns & exchanges
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="sticky top-24"
              >
                <div className="bg-white rounded-lg border border-stone-100 shadow-sm overflow-hidden">
                  {/* Header */}
                  <div className="p-6 border-b border-stone-100 bg-gradient-to-r from-stone-50 to-amber-50/30">
                    <h3 className="font-serif text-xl text-stone-800">
                      Order Summary
                    </h3>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Promo Code */}
                    <div>
                      {!appliedPromo && (
                        <div>
                          {!showPromoInput ? (
                            <button
                              onClick={() => setShowPromoInput(true)}
                              className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors w-full text-left"
                            >
                              <Tag className="w-4 h-4" />
                              <span className="text-sm">Add promo code</span>
                            </button>
                          ) : (
                            <div className="space-y-3">
                              <div className="flex space-x-2">
                                <input
                                  type="text"
                                  placeholder="Enter promo code"
                                  value={promoCode}
                                  onChange={(e) => setPromoCode(e.target.value)}
                                  className="flex-1 px-3 py-2 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                                <button
                                  onClick={applyPromoCode}
                                  className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm"
                                >
                                  Apply
                                </button>
                              </div>
                              <button
                                onClick={() => setShowPromoInput(false)}
                                className="text-sm text-stone-500 hover:text-stone-700 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {appliedPromo && (
                        <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-green-800">
                              {appliedPromo.description}
                            </span>
                          </div>
                          <button
                            onClick={removePromoCode}
                            className="text-green-600 hover:text-green-700 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-stone-600">
                          Subtotal ({cartItems.length} items)
                        </span>
                        <span className="text-stone-800">
                          ${subtotal.toLocaleString()}
                        </span>
                      </div>

                      {savings > 0 && (
                        <div className="flex items-center justify-between text-green-600">
                          <span>Savings</span>
                          <span>-${savings.toLocaleString()}</span>
                        </div>
                      )}

                      {appliedPromo && (
                        <div className="flex items-center justify-between text-green-600">
                          <span>Promo discount</span>
                          <span>-${promoDiscount.toFixed(2)}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <span className="text-stone-600">Shipping</span>
                          {subtotal > 1000 && (
                            <Info
                              className="w-3 h-3 text-stone-400"
                              title="Free shipping on orders over $1000"
                            />
                          )}
                        </div>
                        <span className="text-stone-800">
                          {shipping === 0 ? "FREE" : `$${shipping}`}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-stone-600">Tax</span>
                        <span className="text-stone-800">
                          ${tax.toFixed(2)}
                        </span>
                      </div>

                      <div className="pt-3 border-t border-stone-200">
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-lg text-stone-800">
                            Total
                          </span>
                          <span className="font-serif text-2xl text-stone-800">
                            ${total.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Checkout Button */}
                    <button className="w-full bg-amber-600 text-white py-4 rounded-lg hover:bg-amber-700 transition-all duration-500 flex items-center justify-center space-x-3 group">
                      <Lock className="w-5 h-5" />
                      <span className="font-light tracking-wider">
                        Secure Checkout
                      </span>
                    </button>

                    {/* Payment Methods */}
                    <div className="text-center">
                      <p className="text-xs text-stone-500 mb-3">We accept</p>
                      <div className="flex items-center justify-center space-x-3">
                        <CreditCard className="w-8 h-8 text-stone-400" />
                        <div className="w-8 h-6 bg-stone-200 rounded"></div>
                        <div className="w-8 h-6 bg-stone-200 rounded"></div>
                        <div className="w-8 h-6 bg-stone-200 rounded"></div>
                      </div>
                    </div>

                    {/* Security Notice */}
                    <div className="flex items-start space-x-3 p-4 bg-stone-50 rounded-lg">
                      <Shield className="w-5 h-5 text-stone-600 mt-0.5" />
                      <div>
                        <p className="text-sm text-stone-700 font-medium mb-1">
                          Secure Transaction
                        </p>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          Your payment information is encrypted and secure. We
                          never store your credit card details.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {showItemDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowItemDetails(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const item = cartItems.find(
                  (item) => item.id === showItemDetails
                );
                if (!item) return null;

                return (
                  <div>
                    <div className="p-6 border-b border-stone-100">
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-2xl text-stone-800">
                          {item.title}
                        </h3>
                        <button
                          onClick={() => setShowItemDetails(null)}
                          className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-96 object-cover rounded-lg"
                          />
                        </div>

                        <div className="space-y-6">
                          <div>
                            <h4 className="font-serif text-xl text-stone-800 mb-2">
                              {item.title}
                            </h4>
                            <p className="text-stone-600 mb-4">
                              by {item.artist}
                            </p>
                            <p className="text-stone-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-stone-600">Medium:</span>
                              <span className="text-stone-800">
                                {item.medium}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-600">
                                Dimensions:
                              </span>
                              <span className="text-stone-800">
                                {item.dimensions}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-600">Year:</span>
                              <span className="text-stone-800">
                                {item.year}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-600">Category:</span>
                              <span className="text-stone-800">
                                {item.category}
                              </span>
                            </div>
                          </div>

                          <div className="pt-6 border-t border-stone-200">
                            <div className="flex items-center justify-between">
                              <span className="font-serif text-xl text-stone-800">
                                Price:
                              </span>
                              <div className="text-right">
                                <span className="font-serif text-2xl text-stone-800">
                                  ${item.price.toLocaleString()}
                                </span>
                                {item.originalPrice && (
                                  <div className="text-stone-500 line-through">
                                    ${item.originalPrice.toLocaleString()}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Cart;
