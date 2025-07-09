// CartPage.jsx — Uses global socket service with updated backend routes and auth headers
import React, { useState, useEffect } from "react";
import socketService from "../socket/socketConnection";
import { motion } from "framer-motion";
import { ShoppingBag, Trash2, Heart, ArrowLeft, Lock } from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [userId, setUserId] = useState(null);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [savedItems, setSavedItems] = useState(new Set());
  const BACKEND_URL = "http://localhost:5005";

  const fetchCart = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/cart`, {
        credentials: "include",
      });
      const data = await res.json();
      setCartItems(data.items || []);
      setUserId(data.user);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    const token = sessionStorage.getItem("token");
    await fetch(`${BACKEND_URL}/cart/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId, quantity }),
    });
    socketService.emit("cart-action", { type: "update", productId, quantity });
  };

  const removeItem = async (productId) => {
    const token = sessionStorage.getItem("token");
    await fetch(`${BACKEND_URL}/cart/remove`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId }),
    });
    socketService.emit("cart-action", { type: "remove", productId });
  };

  const saveForLater = (item) => {
    setSavedItems((prev) => new Set([...prev, item.product._id]));
    removeItem(item.product._id);
  };

  const applyPromoCode = () => {
    const code = promoCode.toUpperCase();
    const promo = promoCodes[code];
    if (promo) {
      setAppliedPromo(promo);
      setPromoCode("");
      setShowPromoInput(false);
    } else {
      alert("Invalid promo code");
    }
  };

  const removePromoCode = () => setAppliedPromo(null);

  useEffect(() => {
    fetchCart();

    socketService.on("cartUpdated", (data) => {
      setCartItems(data.items);
    });

    return () => {
      socketService.off("cartUpdated");
    };
  }, []);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      socketService.connect(token);
    }
  }, []);

  useEffect(() => {
    if (userId) socketService.emit("joinCartRoom", userId);
  }, [userId]);

  const subtotal = cartItems.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const savings = cartItems.reduce(
    (sum, i) =>
      i.product.originalPrice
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
    SAVE10: { type: "percentage", discount: 0.1, description: "10% off!" },
    FREESHIP: { type: "flat", discount: 50, description: "Free shipping" },
  };

  const handleCheckout = async () => {
    const token = sessionStorage.getItem("token");

    try {
      const res = await fetch(`${BACKEND_URL}/api/orders/init`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        // Store orderId locally or navigate with it
        console.log("✅ Order initiated:", data.orderId);
        localStorage.setItem("orderId", data.orderId); // Optional
        window.location.href = "/checkout"; // or use navigate("/checkout")
      } else {
        alert(data.message || "Failed to initiate order");
      }
    } catch (err) {
      console.error("❌ Checkout error:", err.message);
      alert("An error occurred while starting checkout.");
    }
  };

  return (
    <main className="min-h-screen bg-stone-50">
      <section className="py-20 text-center">
        <h1 className="text-5xl font-serif text-stone-800">Your Cart</h1>
        <p className="text-stone-500">Real-time updates enabled</p>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.product._id}
              className="bg-white p-4 rounded shadow flex gap-4"
            >
              <img
                src={item.product.image}
                alt={item.product.title}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item.product.title}</h3>
                <p className="text-sm text-stone-500">Qty: {item.quantity}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity - 1)
                    }
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.product._id)}
                    className="text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    onClick={() => saveForLater(item)}
                    className="text-amber-600"
                  >
                    <Heart size={16} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-serif mb-4">Order Summary</h2>
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Savings</span>
                <span>-${savings.toFixed(2)}</span>
              </div>
            )}
            {appliedPromo && (
              <div className="flex justify-between text-green-600">
                <span>Promo</span>
                <span>-${promoDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            className="w-full mt-6 bg-amber-600 text-white py-3 rounded hover:bg-amber-700 flex items-center justify-center gap-2"
            onClick={handleCheckout}
          >
            <Lock size={16} /> Secure Checkout
          </button>
        </div>
      </div>
    </main>
  );
};

export default Cart;
