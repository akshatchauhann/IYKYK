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
  X,
  Home,
  Briefcase,
  Building,
  Plus,
  Star,
} from "lucide-react";

const Checkout = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: ''
  });
  const [sameAsShipping, setSameAsShipping] = useState(true);
  
  const savedAddresses = [
    {
      id: 1,
      type: "home",
      nickname: "Home",
      name: "Isabella Chen",
      company: "",
      street: "1234 Art District Avenue",
      apartment: "Apt 5B",
      city: "San Francisco",
      state: "CA",
      zip: "94102",
      country: "United States",
      phone: "+1 (555) 123-4567",
      email: "isabella.chen@email.com",
      isDefault: true,
      instructions: "Ring buzzer for apartment 5B",
      verified: true,
    },
    {
      id: 2,
      type: "work",
      nickname: "Office",
      name: "Isabella Chen",
      company: "Creative Studio Inc.",
      street: "567 Gallery Street",
      apartment: "Suite 200",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      country: "United States",
      phone: "+1 (555) 987-6543",
      email: "i.chen@creativestudio.com",
      isDefault: false,
      instructions: "Reception on 2nd floor",
      verified: true,
    },
    {
      id: 3,
      type: "other",
      nickname: "Parents' House",
      name: "Isabella Chen",
      company: "",
      street: "890 Maple Street",
      apartment: "",
      city: "Berkeley",
      state: "CA",
      zip: "94704",
      country: "United States",
      phone: "+1 (555) 456-7890",
      email: "isabella.chen@email.com",
      isDefault: false,
      instructions: "Use side gate entrance",
      verified: false,
    },
  ];

  const selectedAddress = savedAddresses.find(addr => addr.id === selectedAddressId);
  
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

  const getTypeIcon = (type) => {
    const icons = {
      home: Home,
      work: Briefcase,
      other: Building,
    };
    return icons[type] || Building;
  };

  const handleAddressSelection = () => {
    if (selectedAddressId) {
      setActiveStep(2);
    }
  };

  const handlePaymentContinue = () => {
    if (paymentData.cardNumber && paymentData.expiry && paymentData.cvv && paymentData.cardName) {
      setActiveStep(3);
    }
  };

  const handlePlaceOrder = () => {
    console.log("Order placed with:", {
      address: selectedAddress,
      payment: paymentData,
      items: cartItems
    });
  };

  return (
    <main className="min-h-screen bg-stone-50">
      <section className="bg-white border-b border-stone-200">
        <div className="container mx-auto px-4 max-w-7xl py-6">
          <div className="flex items-center justify-between">
            <button className="flex items-center space-x-2 text-stone-600 hover:text-stone-800 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Cart</span>
            </button>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm text-stone-600">Secure Checkout</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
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
              {activeStep === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="font-serif text-2xl text-stone-800">Select Shipping Address</h2>
                    <button className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors">
                      <Plus className="w-4 h-4" />
                      <span className="text-sm">Add New Address</span>
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {savedAddresses.map((address) => {
                      const TypeIcon = getTypeIcon(address.type);
                      const isSelected = selectedAddressId === address.id;
                      
                      return (
                        <motion.div
                          key={address.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          onClick={() => setSelectedAddressId(address.id)}
                          className={`cursor-pointer border-2 p-6 transition-all duration-300 ${
                            isSelected 
                              ? 'border-amber-600 bg-amber-50' 
                              : 'border-stone-200 hover:border-stone-300 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4 flex-1">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                isSelected ? 'bg-amber-600 text-white' : 'bg-stone-100'
                              }`}>
                                {isSelected ? (
                                  <Check className="w-5 h-5" />
                                ) : (
                                  <TypeIcon className="w-5 h-5 text-stone-600" />
                                )}
                              </div>
                              
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h3 className="font-medium text-stone-800">{address.nickname}</h3>
                                  {address.isDefault && (
                                    <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full flex items-center space-x-1">
                                      <Star className="w-3 h-3 fill-current" />
                                      <span>Default</span>
                                    </span>
                                  )}
                                  {address.verified && (
                                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex items-center space-x-1">
                                      <Check className="w-3 h-3" />
                                      <span>Verified</span>
                                    </span>
                                  )}
                                </div>
                                
                                <div className="text-sm text-stone-600 space-y-1">
                                  <p className="font-medium">{address.name}</p>
                                  {address.company && <p>{address.company}</p>}
                                  <p>{address.street}{address.apartment && `, ${address.apartment}`}</p>
                                  <p>{address.city}, {address.state} {address.zip}</p>
                                  {address.phone && <p className="text-stone-500">{address.phone}</p>}
                                  {address.instructions && (
                                    <p className="text-stone-500 italic mt-2">Note: {address.instructions}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                  
                  <div className="pt-6">
                    <button
                      onClick={handleAddressSelection}
                      disabled={!selectedAddressId}
                      className={`w-full md:w-auto px-8 py-4 flex items-center justify-center space-x-2 transition-all duration-300 ${
                        selectedAddressId 
                          ? 'bg-amber-600 text-white hover:bg-amber-700' 
                          : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      <span>Continue to Payment</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {activeStep === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-serif text-2xl text-stone-800 mb-8">Payment Information</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={paymentData.cardNumber}
                          onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                          className="w-full px-4 py-3 pr-12 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                        <CreditCard className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={paymentData.expiry}
                          onChange={(e) => setPaymentData({...paymentData, expiry: e.target.value})}
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          value={paymentData.cvv}
                          onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                          className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Name on Card</label>
                      <input
                        type="text"
                        value={paymentData.cardName}
                        onChange={(e) => setPaymentData({...paymentData, cardName: e.target.value})}
                        className="w-full px-4 py-3 border border-stone-200 focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div className="border-t border-stone-200 pt-6">
                      <label className="flex items-center space-x-3 cursor-pointer">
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
                        onClick={() => setActiveStep(1)}
                        className="px-6 py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        onClick={handlePaymentContinue}
                        className="px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors flex items-center space-x-2"
                      >
                        <span>Review Order</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeStep === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-serif text-2xl text-stone-800 mb-8">Review Your Order</h2>
                  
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
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white border border-stone-200 p-6">
                      <h3 className="font-medium text-stone-800 mb-4">Shipping Address</h3>
                      {selectedAddress && (
                        <div className="text-sm text-stone-600 space-y-1">
                          <p className="font-medium">{selectedAddress.nickname}</p>
                          <p>{selectedAddress.name}</p>
                          {selectedAddress.company && <p>{selectedAddress.company}</p>}
                          <p>{selectedAddress.street}{selectedAddress.apartment && `, ${selectedAddress.apartment}`}</p>
                          <p>{selectedAddress.city}, {selectedAddress.state} {selectedAddress.zip}</p>
                          <p>{selectedAddress.country}</p>
                          {selectedAddress.phone && <p className="mt-2">{selectedAddress.phone}</p>}
                          {selectedAddress.email && <p>{selectedAddress.email}</p>}
                        </div>
                      )}
                    </div>
                    
                    <div className="bg-white border border-stone-200 p-6">
                      <h3 className="font-medium text-stone-800 mb-4">Payment Method</h3>
                      <div className="text-sm text-stone-600">
                        <p>Card ending in ****{paymentData.cardNumber.slice(-4)}</p>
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