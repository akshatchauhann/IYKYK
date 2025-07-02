/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Card,
  CardContent,
  Input,
  Button,
} from "./AdminUI";
import {
  Bell,
  Users,
  Settings,
  BarChart,
  ClipboardList,
  Plus,
} from "lucide-react";

const BASE_URL = "http://localhost:5005/"; // 🔁 Change if needed

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [error, setError] = useState("");

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, notifRes, custRes, analyticsRes] = await Promise.all([
          fetch(`${BASE_URL}/orders`).then((res) => res.json()),
          fetch(`${BASE_URL}/notifications`).then((res) => res.json()),
          fetch(`${BASE_URL}/customers`).then((res) => res.json()),
          fetch(`${BASE_URL}/analytics`).then((res) => res.json()),
        ]);

        setOrders(ordersRes);
        setNotifications(notifRes);
        setCustomers(custRes);
        setAnalytics(analyticsRes);
      } catch (err) {
        console.error("Failed to fetch:", err);
        setError("Failed to load dashboard data.");
      }
    };

    fetchData();
  }, []);

  // Handle add product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    const form = e.target;
    const newProduct = {
      name: form.name.value,
      image: form.image.value,
      description: form.description.value,
      price: Number(form.price.value),
      discount: Number(form.discount.value),
      artist: form.artist.value,
    };

    try {
      const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) throw new Error("Failed to add product");

      const saved = await res.json();
      setProducts((prev) => [...prev, saved]);
      form.reset();
    } catch (err) {
      console.error(err);
      setError("Could not save product.");
    }
  };

  return (
    <div className="p-6 bg-white">
      <h1 className="text-3xl font-bold mb-6">Kalaswati Admin Dashboard</h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <Tabs defaultTab="addProduct">
        <TabsList>
          <TabsTrigger key="addProduct" value="addProduct">
            <Plus className="inline-block mr-1" />
            Add Product
          </TabsTrigger>
          <TabsTrigger key="orders" value="orders">
            <ClipboardList className="inline-block mr-1" />
            Active Orders
          </TabsTrigger>
          <TabsTrigger key="notifications" value="notifications">
            <Bell className="inline-block mr-1" />
            Notifications
          </TabsTrigger>
          <TabsTrigger key="customers" value="customers">
            <Users className="inline-block mr-1" />
            Customers
          </TabsTrigger>
          <TabsTrigger key="analytics" value="analytics">
            <BarChart className="inline-block mr-1" />
            Analytics
          </TabsTrigger>
          <TabsTrigger key="settings" value="settings">
            <Settings className="inline-block mr-1" />
            Admin Settings
          </TabsTrigger>
        </TabsList>

        {/* ➕ Add Product Tab */}
        <TabsContent value="addProduct">
          <Card className="mt-4">
            <CardContent>
              <form
                onSubmit={handleAddProduct}
                className="grid grid-cols-2 gap-4"
              >
                <Input name="name" placeholder="Product Name" required />
                <Input name="image" placeholder="Image URL" required />
                <Input name="description" placeholder="Description" required />
                <Input
                  name="price"
                  placeholder="Price"
                  type="number"
                  required
                />
                <Input
                  name="discount"
                  placeholder="Discount (%)"
                  type="number"
                />
                <Input name="artist" placeholder="Artist Name" required />
                <Button type="submit" className="col-span-2">
                  Add Product
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 📦 Active Orders */}
        <TabsContent value="orders">
          <Card className="mt-4">
            <CardContent>
              <h2 className="text-xl font-semibold mb-4">Active Orders</h2>
              {orders.length ? (
                orders.map((order) => (
                  <div key={order._id || order.id} className="border-b py-2">
                    Order #{order._id || order.id}
                  </div>
                ))
              ) : (
                <p>No active orders.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 🔔 Notifications */}
        <TabsContent value="notifications">
          <Card className="mt-4">
            <CardContent>
              <h2 className="text-xl font-semibold mb-4">
                Order Notifications
              </h2>
              {notifications.length ? (
                notifications.map((notif) => (
                  <div
                    key={notif._id || notif.orderId}
                    className="border-b py-2"
                  >
                    <p>Order #{notif.orderId}</p>
                    <p>User: {notif.user}</p>
                    <p>Address: {notif.address}</p>
                  </div>
                ))
              ) : (
                <p>No new notifications.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 👥 Customers */}
        <TabsContent value="customers">
          <Card className="mt-4">
            <CardContent>
              <h2 className="text-xl font-semibold mb-4">Customers</h2>
              {customers.length ? (
                customers.map((cust) => (
                  <div key={cust._id || cust.email} className="border-b py-2">
                    {cust.name} - {cust.email}
                  </div>
                ))
              ) : (
                <p>No customers found.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 📊 Analytics */}
        <TabsContent value="analytics">
          <Card className="mt-4">
            <CardContent>
              <h2 className="text-xl font-semibold mb-4">Analytics</h2>
              <p>Total Orders: {analytics.totalOrders || 0}</p>
              <p>Total Revenue: ₹{analytics.totalRevenue || 0}</p>
              <p>Top Artist: {analytics.topArtist || "N/A"}</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ⚙️ Settings */}
        <TabsContent value="settings">
          <Card className="mt-4">
            <CardContent>
              <h2 className="text-xl font-semibold mb-4">Admin Settings</h2>
              <Button className="bg-red-600 hover:bg-red-700">Logout</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
