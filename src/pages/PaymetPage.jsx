import React, { useState } from "react";

const PaymentsPage = () => {
  const [payments, setPayments] = useState([
    {
      id: 1,
      cardHolder: "John Doe",
      cardNumber: "**** **** **** 1234",
      expiry: "12/25",
      isDefault: true,
    },
    {
      id: 2,
      cardHolder: "Jane Smith",
      cardNumber: "**** **** **** 5678",
      expiry: "08/24",
      isDefault: false,
    },
  ]);

  const [formData, setFormData] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddPayment = () => {
    if (!formData.cardHolder || !formData.cardNumber || !formData.expiry) return;
    const newPayment = {
      id: Date.now(),
      ...formData,
      cardNumber: `**** **** **** ${formData.cardNumber.slice(-4)}`,
      isDefault: payments.length === 0,
    };
    setPayments((prev) => [...prev, newPayment]);
    setFormData({ cardHolder: "", cardNumber: "", expiry: "" });
  };

  const handleDelete = (id) => {
    setPayments((prev) => prev.filter((p) => p.id !== id));
  };

  const setAsDefault = (id) => {
    setPayments((prev) =>
      prev.map((p) => ({ ...p, isDefault: p.id === id }))
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Payment Methods</h1>

      <div className="space-y-4">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between bg-white shadow-sm"
          >
            <div className="mb-2 sm:mb-0">
              <p className="font-medium">{payment.cardHolder}</p>
              <p className="text-sm text-gray-600">
                {payment.cardNumber} — Expires {payment.expiry}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {!payment.isDefault && (
                <button
                  onClick={() => setAsDefault(payment.id)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Set as default
                </button>
              )}
              <button
                onClick={() => handleDelete(payment.id)}
                className="text-sm text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-6">
        <h2 className="text-lg font-semibold mb-4">Add New Payment Method</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            name="cardHolder"
            placeholder="Card Holder Name"
            value={formData.cardHolder}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="text"
            name="cardNumber"
            placeholder="Card Number"
            value={formData.cardNumber}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="text"
            name="expiry"
            placeholder="Expiry (MM/YY)"
            value={formData.expiry}
            onChange={handleInputChange}
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <button
          onClick={handleAddPayment}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Payment
        </button>
      </div>
    </div>
  );
};

export default PaymentsPage;
