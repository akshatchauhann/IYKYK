import React, { useEffect, useState } from "react";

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
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-semibold mb-6">My Addresses</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 border p-6 rounded-lg shadow-sm mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="street"
            placeholder="Street Address"
            value={formData.street}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="apartment"
            placeholder="Apartment, suite, etc. (optional)"
            value={formData.apartment}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="zip"
            placeholder="ZIP Code"
            value={formData.zip}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        <textarea
          name="instructions"
          placeholder="Delivery Instructions (optional)"
          value={formData.instructions}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isDefault"
            checked={formData.isDefault}
            onChange={handleChange}
          />
          <label>Set as default address</label>
        </div>

        <button
          type="submit"
          className="bg-amber-600 text-white px-6 py-2 rounded hover:bg-amber-700"
        >
          {isEditing ? "Update Address" : "Add Address"}
        </button>
      </form>

      <div className="space-y-4">
        {addresses.map((addr) => (
          <div
            key={addr._id}
            className="border p-4 rounded flex flex-col md:flex-row md:justify-between md:items-center"
          >
            <div>
              <p className="font-semibold">{addr.name}</p>
              <p>
                {addr.street}, {addr.apartment}
              </p>
              <p>
                {addr.city}, {addr.state} {addr.zip}, {addr.country}
              </p>
              <p>Phone: {addr.phone}</p>
              {addr.instructions && <p>Instructions: {addr.instructions}</p>}
              {addr.isDefault && (
                <p className="text-green-600 font-semibold">Default</p>
              )}
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <button
                onClick={() => startEdit(addr)}
                className="text-blue-600 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => deleteAddress(addr._id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddressesPage;
