import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Lock,
  Check,
  ChevronRight,
  MapPin,
  Package,
  Shield,
  ArrowLeft,
  Info,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const Checkout = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [shippingData, setShippingData] = useState({});
  const [paymentData, setPaymentData] = useState({});
  const [sameAsShipping, setSameAsShipping] = useState(true);
  
  const steps = [
    { id: 1, name: "Shipping", icon: MapPin },
    { id: 2, name: "Payment", icon: CreditCard },
    { id: 3, name: "Review", icon: Package },
  ];

  const cartItems = [
    {
      id: 1,
      title: "Renaissance Garden",
      artist: "Maria Castellano",
      price: 2850,
      image: "/images/art-1.jpg",
      dimensions: '24" x 32"',
      medium: "Oil on Canvas",
    },
    {
      id: 2,
      title: "Venetian Cartography, 1642",
      artist: "Historical Collection",
      price: 4200,
      image: "/images/art-2.jpg",
      dimensions: '18" x 24"',
      medium: "Hand-colored Engraving",
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0;
  const tax = subtotal * 0.0875;
  const total = subtotal + shipping + tax;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    setShippingData(Object.fromEntries(formData));
    setActiveStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    setPaymentData(Object.fromEntries(formData));
    setActiveStep(3);
  };

  const handlePlaceOrder = () => {
    // Handle order placement
    console.log("Order placed!");
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-white border-b border-stone-200">
        <div className="container mx-auto px-4 max-w-7xl py-6">
          <div className="flex items-center justify-between">
            <Link to="/cart" className="flex items-center space-x-2 text-stone-600 hover:text-stone-800 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Cart</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm text-stone-600">Secure Checkout</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="mb-12">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activeStep === step.id;
                  const isCompleted = activeStep > step.id;
                  
                  return (
                    <React.Fragment key={step.id}>
                      <div className="flex flex-col items-center">
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: isActive || isCompleted ? 1 : 0.8 }}
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                            isActive ? "bg-amber-600 text-white" :
                            isCompleted ? "bg-green-600 text-white" :
                            "bg-stone-200 text-stone-500"
                          }`}
                        >
                          {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                        </motion.div>
                        <span className={`mt-2 text-sm font-medium ${
                          isActive || isCompleted ? "text-stone-800" : "text-stone-500"
                        }`}>
                          {step.name}
                        </span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`flex-1 h-px mx-4 transition-colors ${
                          isCompleted ? "bg-green-600" : "bg-stone-200"
                        }`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {/* Shipping Form */}
              {activeStep === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-serif text-2xl text-stone-800 mb-8">Shipping Information</h2>
                  <form onSubmit={handleShippingSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                        <input
                          name="firstName"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                        <input
                          name="lastName"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Street Address</label>
                      <input
                        name="address"
                        required
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-sm font-medium text-stone-700 mb-2">City</label>
                        <input
                          name="city"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">State</label>
                        <input
                          name="state"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">ZIP Code</label>
                        <input
                          name="zip"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    <div className="pt-6">
                      <button
                        type="submit"
                        className="w-full md:w-auto px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>Continue to Payment</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Payment Form */}
              {activeStep === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-serif text-2xl text-stone-800 mb-8">Payment Information</h2>
                  <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Card Number</label>
                      <div className="relative">
                        <input
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          required
                          className="w-full px-4 py-3 pr-12 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                        <CreditCard className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Expiry Date</label>
                        <input
                          name="expiry"
                          placeholder="MM/YY"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">CVV</label>
                        <input
                          name="cvv"
                          placeholder="123"
                          required
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Name on Card</label>
                      <input
                        name="cardName"
                        required
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div className="border-t border-stone-200 pt-6">
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={sameAsShipping}
                          onChange={(e) => setSameAsShipping(e.target.checked)}
                          className="w-5 h-5 text-amber-600 border-stone-300 focus:ring-amber-600"
                        />
                        <span className="text-sm text-stone-700">Billing address same as shipping</span>
                      </label>
                    </div>
                    
                    <div className="pt-6 flex space-x-4">
                      <button
                        type="button"
                        onClick={() => setActiveStep(1)}
                        className="px-6 py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors flex items-center space-x-2"
                      >
                        <span>Review Order</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Review Order */}
              {activeStep === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-serif text-2xl text-stone-800 mb-8">Review Your Order</h2>
                  
                  {/* Order Items */}
                  <div className="bg-white border border-stone-200 p-6 mb-6">
                    <h3 className="font-medium text-stone-800 mb-4">Order Items</h3>
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-start space-x-4 pb-4 border-b border-stone-100 last:border-0 last:pb-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-20 h-20 object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-serif text-stone-800">{item.title}</h4>
                            <p className="text-sm text-stone-600">{item.artist}</p>
                            <p className="text-xs text-stone-500">{item.medium} • {item.dimensions}</p>
                          </div>
                          <p className="font-medium text-stone-800">${item.price.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Shipping & Payment Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white border border-stone-200 p-6">
                      <h3 className="font-medium text-stone-800 mb-4">Shipping Address</h3>
                      <div className="text-sm text-stone-600 space-y-1">
                        <p>{shippingData.firstName} {shippingData.lastName}</p>
                        <p>{shippingData.address}</p>
                        <p>{shippingData.city}, {shippingData.state} {shippingData.zip}</p>
                        <p>{shippingData.email}</p>
                        <p>{shippingData.phone}</p>
                      </div>
                    </div>
                    
                    <div className="bg-white border border-stone-200 p-6">
                      <h3 className="font-medium text-stone-800 mb-4">Payment Method</h3>
                      <div className="text-sm text-stone-600">
                        <p>Card ending in ****{paymentData.cardNumber?.slice(-4)}</p>
                        <p>{paymentData.cardName}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setActiveStep(2)}
                      className="px-6 py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors flex items-center space-x-2"
                    >
                      <Lock className="w-5 h-5" />
                      <span>Place Order</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-stone-200 p-6 sticky top-6">
              <h3 className="font-serif text-xl text-stone-800 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-stone-800 truncate">{item.title}</p>
                      <p className="text-xs text-stone-600">{item.artist}</p>
                    </div>
                    <p className="text-sm font-medium text-stone-800">${item.price.toLocaleString()}</p>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-stone-200 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="text-stone-800">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Tax</span>
                  <span className="text-stone-800">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-stone-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium text-stone-800">Total</span>
                    <span className="font-serif text-xl text-stone-800">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-stone-200">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-stone-600">Secure checkout</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Package className="w-4 h-4 text-amber-600" />
                    <span className="text-stone-600">Free insured shipping</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Check className="w-4 h-4 text-blue-600" />
                    <span className="text-stone-600">Authenticity guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;