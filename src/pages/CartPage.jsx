import { API_BASE_URL } from "../config/api";
// CartPage.jsx — Updated with common notification system
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Heart,
  ArrowLeft,
  Lock,
  ShoppingCart,
  Plus,
  Minus,
  Tag,
  X,
  Gift,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../components/common/Addtocart"; // Adjust path accordingly
import { useWishlist } from "../components/common/Addtowishlist";
import { useNotifications } from "../components/common/NotificationContext"; // Add this import
import { useAuth } from "../context/authContext";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [userId, setUserId] = useState(null);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [savedItems, setSavedItems] = useState(new Set());

  const { getCart, updateCartItem, removeFromCart, clearCart } = useCart();

  const { addToWishlist } = useWishlist();

  const { isLoggedIn } = useAuth();

  // Use the common notification system
  const {
    showSuccess,
    showError,
    showWishlistAddNotification,
    showInfo,
    showWarning,
  } = useNotifications();

  useEffect(() => {
    const loadCart = async () => {
      try {
        if (!isLoggedIn) {
          return;
        }
        const data = await getCart();
        setCartItems(data.items || []);
        setUserId(data.user);
      } catch (err) {
        console.error("Error loading cart:", err.message);
        showError("Failed to load cart items", { title: "Loading Error" });
      }
    };

    loadCart();
  }, []);

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    // 🔄 Optimistically update the local cart
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product._id === productId ? { ...item, quantity } : item
      )
    );

    try {
      await updateCartItem(productId, quantity);
      showSuccess(`Quantity updated to ${quantity}`, { duration: 2000 });
    } catch (err) {
      showError("Failed to update item quantity", { title: "Update Error" });

      // ⛑️ Optional: Fallback to fetch full cart if backend failed
      try {
        const updatedCart = await getCart();
        setCartItems(updatedCart.items || []);
      } catch (fetchErr) {
        console.error("Error syncing cart after failure:", fetchErr);
      }
    }
  };

  const removeItem = async (productId) => {
    try {
      await removeFromCart(productId);
      const data = await getCart(); // 👈 Fetch updated cart
      setCartItems(data.items || []);
      showSuccess("Item removed from cart", { duration: 2000 });
    } catch (err) {
      showError("Failed to remove item from cart", { title: "Remove Error" });
    }
  };

  const saveForLater = async (item) => {
    try {
      // Add to wishlist first
      await addToWishlist(item.product._id, {
        title: item.product.name,
        artist: item.product.artist,
        price: item.product.price,
        image: item.product.images?.[0],
        category: item.product.category?.main || "Art",
      });

      // Remove from cart
      await removeFromCart(item.product._id);

      // Update cart items
      const data = await getCart();
      setCartItems(data.items || []);

      // Update saved items state
      setSavedItems((prev) => new Set([...prev, item.product._id]));

      // Show wishlist notification with product details
      showWishlistAddNotification("Saved to your wishlist for later!", {
        name: item.product.name,
        artist: item.product.artist,
        image: item.product.images?.[0],
      });
    } catch (error) {
      console.error("Error saving for later:", error);
      showError(error.message || "Failed to save item for later", {
        title: "Save Error",
      });
    }
  };

  const applyPromoCode = () => {
    const code = promoCode.toUpperCase();
    const promo = promoCodes[code];
    if (promo) {
      setAppliedPromo(promo);
      setPromoCode("");
      setShowPromoInput(false);
      showSuccess(`Promo code applied: ${promo.description}`, {
        title: "Discount Applied",
        duration: 3000,
      });
    } else {
      showError("Invalid promo code. Please check and try again.", {
        title: "Invalid Code",
        duration: 3000,
      });
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showInfo("Promo code removed", { title: "Code Removed", duration: 2000 });
  };

  const subtotal = cartItems.reduce(
    (sum, i) => (i?.product?.price ? sum + i.product.price * i.quantity : sum),
    0
  );

  const savings = cartItems.reduce(
    (sum, i) =>
      i?.product?.originalPrice && i?.product?.price
        ? sum + (i.product.originalPrice - i.product.price) * i.quantity
        : sum,
    0
  );

  const promoDiscount = appliedPromo
    ? appliedPromo.type === "percentage"
      ? subtotal * appliedPromo.discount
      : appliedPromo.discount
    : 0;
  const shipping =
    subtotal > 1000 || appliedPromo?.description.includes("Free shipping")
      ? 0
      : 50;
  const tax = (subtotal - promoDiscount) * 0.08;
  const total = subtotal - promoDiscount + shipping + tax;

  const promoCodes = {
    SAVE10: {
      type: "percentage",
      discount: 0.1,
      description: "10% off your order",
    },
    FREESHIP: { type: "flat", discount: 50, description: "Free shipping" },
    WELCOME20: {
      type: "percentage",
      discount: 0.2,
      description: "20% off for new customers",
    },
  };

  const handleCheckout = async () => {
    const token = sessionStorage.getItem("token");
    try {
      const res = await fetch(
        `${API_BASE_URL}/orders/init`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        }
      );

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("orderId", data.orderId);
        showSuccess("Redirecting to checkout...", { duration: 2000 });
        setTimeout(() => {
          window.location.href = "/checkout";
        }, 1000);
      } else {
        showError(data.message || "Failed to initiate checkout", {
          title: "Checkout Error",
        });
      }
    } catch (err) {
      showError(
        "An error occurred while starting checkout. Please try again.",
        { title: "Network Error" }
      );
    }
  };

  // Empty Cart Component with matching aesthetic
  const EmptyCart = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-lg mx-auto text-center py-8"
    >
      <div className="bg-white border border-stone-200 rounded-lg shadow-sm p-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div className="w-24 h-24 mx-auto mb-6 bg-stone-100 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-12 h-12 text-stone-400" />
          </div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-px bg-amber-600 mx-auto mb-4"
          />
          <h2 className="font-serif text-2xl text-stone-800 mb-3 font-light tracking-wide">
            Your cart is empty
          </h2>
          <p className="text-stone-600 font-light leading-relaxed mb-6 text-sm">
            Discover exceptional artworks and unique pieces to begin building
            your collection.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="space-y-3"
        >
          <Link
            to="/shop"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-stone-900 text-white hover:bg-stone-800 transition-all duration-300 rounded font-light tracking-wide text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Discover Art</span>
          </Link>

          <div className="flex items-center justify-center space-x-3">
            <Link
              to="/"
              className="inline-flex items-center space-x-1 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-all duration-300 rounded font-light text-sm"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Home</span>
            </Link>

            <Link
              to="/wishlist"
              className="inline-flex items-center space-x-1 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-all duration-300 rounded font-light text-sm"
            >
              <Heart className="w-3 h-3" />
              <span>Wishlist</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 pt-6 border-t border-stone-200"
        >
          <p className="text-xs text-stone-500 mb-3 font-light">
            Popular categories:
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { name: "Paintings", category: "paintings" },
              { name: "Sculptures", category: "sculptures" },
              { name: "Fine Prints", category: "prints" },
              { name: "Antique Maps", category: "maps" },
            ].map(({ name, category }) => (
              <Link
                key={category}
                to={`/shop?category=${category}`}
                className="px-3 py-1 bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors rounded-full text-xs font-light"
              >
                {name}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  return (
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
              Your Cart
            </h1>
            <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
              {cartItems.length === 0
                ? "Ready to start your art collection?"
                : `${cartItems.length} ${
                    cartItems.length === 1 ? "item" : "items"
                  } ready for checkout`}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-20">
        {cartItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-between mb-8"
              >
                <div>
                  <h2 className="font-serif text-2xl text-stone-800 mb-2 font-light">
                    Shopping Cart
                  </h2>
                  <p className="text-stone-600 font-light">
                    {cartItems.length}{" "}
                    {cartItems.length === 1 ? "item" : "items"} in your cart
                  </p>
                </div>
              </motion.div>

              {cartItems.map((item, index) => (
                <motion.div
                  key={item.product?._id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative bg-white border ${
                    item.product
                      ? "border-stone-200 hover:border-stone-300"
                      : "border-red-300 opacity-50"
                  } transition-all duration-300 rounded-lg overflow-hidden group hover:shadow-lg`}
                >
                  {!item.product && (
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                      <span className="text-red-700 font-semibold">
                        Item no longer available
                      </span>
                    </div>
                  )}

                  {item.product && (
                    <div className="p-6">
                      <div className="flex flex-col sm:flex-row gap-6">
                        <div className="flex-shrink-0 w-full sm:w-32 h-32 bg-stone-100 rounded-lg overflow-hidden">
                          <img
                            src={item.product?.images?.[0]}
                            alt={item.product?.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                            <div className="flex-1 min-w-0 mb-4 sm:mb-0">
                              <h3 className="font-serif text-xl text-stone-800 mb-2 font-light truncate">
                                {item.product?.name}
                              </h3>
                              {item.product.artist && (
                                <p className="text-stone-600 font-light mb-2">
                                  {item.product.artist}
                                </p>
                              )}
                              {item.product.medium &&
                                item.product.dimensions && (
                                  <p className="text-sm text-stone-500 font-light">
                                    {item.product.medium} •{" "}
                                    {item.product.dimensions}
                                  </p>
                                )}
                            </div>

                            <div className="text-right flex-shrink-0">
                              <div className="text-xl font-light text-stone-800 mb-1">
                                $
                                {(item.product.price * item.quantity).toFixed(
                                  2
                                )}
                              </div>
                              {item.product.originalPrice && (
                                <div className="text-stone-500 line-through text-sm">
                                  $
                                  {(
                                    item.product.originalPrice * item.quantity
                                  ).toFixed(2)}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.product._id,
                                      item.quantity - 1
                                    )
                                  }
                                  className="p-2 hover:bg-stone-50 transition-colors"
                                >
                                  <Minus className="w-4 h-4 text-stone-600" />
                                </button>
                                <span className="px-4 py-2 text-center min-w-[3rem] font-light">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item.product._id,
                                      item.quantity + 1
                                    )
                                  }
                                  className="p-2 hover:bg-stone-50 transition-colors"
                                >
                                  <Plus className="w-4 h-4 text-stone-600" />
                                </button>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <button
                                onClick={() => saveForLater(item)}
                                className="flex items-center space-x-2 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded-lg font-light"
                              >
                                <Heart className="w-4 h-4" />
                                <span>Save for Later</span>
                              </button>

                              <button
                                onClick={() => removeItem(item.product._id)}
                                className="p-2 border border-stone-300 text-red-600 hover:bg-red-50 transition-colors rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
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
                  <div className="flex justify-between text-stone-600 font-light">
                    <span>
                      Subtotal ({cartItems.length}{" "}
                      {cartItems.length === 1 ? "item" : "items"})
                    </span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  {savings > 0 && (
                    <div className="flex justify-between text-green-600 font-light">
                      <span>You Save</span>
                      <span>-${savings.toFixed(2)}</span>
                    </div>
                  )}

                  {appliedPromo && (
                    <div className="flex justify-between text-green-600 font-light">
                      <span>Promo Discount</span>
                      <span>-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-stone-600 font-light">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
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

                {/* Promo Code Section */}
                <div className="mb-6 pb-6 border-b border-stone-200">
                  <AnimatePresence>
                    {!showPromoInput ? (
                      <button
                        onClick={() => setShowPromoInput(true)}
                        className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors font-light"
                      >
                        <Tag className="w-4 h-4" />
                        <span>Add promo code</span>
                      </button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3"
                      >
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Enter promo code"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="w-full p-3 border border-stone-300 rounded-lg focus:border-stone-800 focus:outline-none font-light"
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                applyPromoCode();
                              }
                            }}
                          />
                          <button
                            onClick={() => setShowPromoInput(false)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={applyPromoCode}
                          className="w-full bg-amber-600 text-white py-3 rounded-lg hover:bg-amber-700 transition-colors font-light"
                        >
                          Apply Code
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {appliedPromo && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-2">
                        <Gift className="w-4 h-4 text-green-600" />
                        <span className="text-green-800 text-sm font-light">
                          {appliedPromo.description}
                        </span>
                      </div>
                      <button
                        onClick={removePromoCode}
                        className="text-green-600 hover:text-green-700 font-light text-sm"
                      >
                        Remove
                      </button>
                    </motion.div>
                  )}
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-stone-900 text-white py-4 rounded-lg hover:bg-stone-800 transition-all duration-300 flex items-center justify-center space-x-3 font-light tracking-wide"
                >
                  <Lock className="w-5 h-5" />
                  <span>Secure Checkout</span>
                </button>

                <p className="text-xs text-stone-500 text-center mt-4 font-light">
                  Secure checkout powered by industry-leading encryption
                </p>
              </motion.div>
            </div>
          </div>
        )}

        {/* Trust Section - Only show when cart has items */}
        {cartItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-24 pt-16 border-t border-stone-200"
          >
            <div className="text-center mb-12">
              <h3 className="font-serif text-2xl text-stone-800 mb-4 font-light">
                Secure & Trusted
              </h3>
              <p className="text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
                Your order is protected with our secure checkout process and
                satisfaction guarantee
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: Lock,
                  title: "Secure Payment",
                  description:
                    "SSL encryption protects your personal and payment information",
                },
                {
                  icon: ShoppingBag,
                  title: "Authenticity Guarantee",
                  description:
                    "Every piece is verified for authenticity and quality",
                },
                {
                  icon: Heart,
                  title: "Satisfaction Promise",
                  description:
                    "30-day return policy for complete peace of mind",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-stone-100 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-stone-600" />
                  </div>
                  <h4 className="font-serif text-lg text-stone-800 mb-3 font-light">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
};

export default Cart;
