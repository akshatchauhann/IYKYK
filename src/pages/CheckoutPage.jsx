import React, { useState, useEffect } from "react";
import { ChevronRight, ArrowLeft } from "lucide-react";

const Checkout = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const cartItems = [
    {
      id: 1,
      title: "Renaissance Garden",
      artist: "Maria Castellano",
      price: 2850,
    },
    {
      id: 2,
      title: "Venetian Cartography",
      artist: "Historical Collection",
      price: 4200,
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.0875;
  const total = subtotal + tax;

  const selectedAddress = savedAddresses.find(
    (addr) => addr._id === selectedAddressId
  );

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    // Fetch addresses
    const fetchAddresses = async () => {
      try {
        const res = await fetch("http://localhost:5005/addresses", {
          credentials: "include", // ⬅️ If using HTTP-only cookies for auth
        });

        if (!res.ok) throw new Error("Failed to fetch addresses");
        const data = await res.json();
        +setSavedAddresses(data || []);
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
      const res = await fetch("http://localhost:5005/payments/cod", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(orderPayload),
      });
      if (res.ok) alert("✅ Order placed via COD!");
    } else {
      const res = await fetch("http://localhost:5005/payments/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(orderPayload),
      });
      const data = await res.json();
      if (data && data.order) {
        const options = {
          key: "YOUR_RAZORPAY_KEY", // Replace with your real Razorpay key
          amount: data.order.amount,
          currency: data.order.currency,
          name: "Art Store",
          description: "Order Payment",
          order_id: data.order.id,
          handler: function (response) {
            fetch("http://localhost:5005/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderDetails: orderPayload,
              }),
            }).then(() => alert("🎉 Payment Success!"));
          },
          theme: { color: "#f59e0b" },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    }
  };

  return (
    <main className="p-8 bg-white min-h-screen">
      {/* Step 1: Address Selection */}
      {activeStep === 1 && (
        <div>
          <h2 className="text-2xl mb-4">Select Shipping Address</h2>

          {loadingAddresses ? (
            <p>Loading addresses...</p>
          ) : fetchError ? (
            <p className="text-red-500">Error: {fetchError}</p>
          ) : savedAddresses.length === 0 ? (
            <p>No saved addresses found.</p>
          ) : (
            savedAddresses.map((addr) => (
              <div
                key={addr._id}
                className={`border p-4 my-2 cursor-pointer ${
                  selectedAddressId === addr._id
                    ? "border-amber-600 bg-amber-50"
                    : "border-gray-200"
                }`}
                onClick={() => setSelectedAddressId(addr._id)}
              >
                <p className="font-semibold">{addr.nickname || addr.type}</p>
                <p>
                  {addr.street}, {addr.city}, {addr.state}
                </p>
                <p>{addr.phone}</p>
              </div>
            ))
          )}

          <button
            className="mt-4 px-6 py-3 bg-amber-600 text-white"
            disabled={!selectedAddressId}
            onClick={() => setActiveStep(2)}
          >
            Continue to Payment
          </button>
        </div>
      )}

      {/* Step 2: Payment Selection */}
      {activeStep === 2 && (
        <div>
          <h2 className="text-2xl mb-4">Select Payment Method</h2>
          <div className="flex gap-4">
            <button
              onClick={() => setPaymentMethod("razorpay")}
              className={`px-4 py-2 border ${
                paymentMethod === "razorpay"
                  ? "border-amber-600 bg-amber-50"
                  : ""
              }`}
            >
              Razorpay
            </button>
            <button
              onClick={() => setPaymentMethod("cod")}
              className={`px-4 py-2 border ${
                paymentMethod === "cod" ? "border-amber-600 bg-amber-50" : ""
              }`}
            >
              Cash on Delivery
            </button>
          </div>

          <div className="mt-6">
            <button onClick={() => setActiveStep(1)} className="mr-4">
              Back
            </button>
            <button
              onClick={() => paymentMethod && setActiveStep(3)}
              className="bg-amber-600 text-white px-6 py-2"
            >
              Review Order
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Review & Confirm */}
      {activeStep === 3 && (
        <div>
          <h2 className="text-2xl mb-4">Review & Confirm</h2>
          <p>
            <strong>Shipping to:</strong> {selectedAddress?.street},{" "}
            {selectedAddress?.city}
          </p>
          <p>
            <strong>Payment:</strong> {paymentMethod?.toUpperCase()}
          </p>

          <div className="mt-6">
            <button onClick={() => setActiveStep(2)} className="mr-4">
              Back
            </button>
            <button
              onClick={handlePlaceOrder}
              className="bg-green-600 text-white px-6 py-2"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default Checkout;
