import React from "react";
import { Card, CardContent, Button } from "../AdminUI";
import { Users, ClipboardList } from "lucide-react";

const Orders = React.memo(
  ({
    orders,
    fetchCustomerProfile,
    loadingProfile,
    selectedCustomer,
    setSelectedCustomer,
  }) => {
    return (
      <Card>
        <CardContent>
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
              Active Orders
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Manage customer orders and fulfillment
            </p>
          </div>

          {orders.length ? (
            <div className="space-y-3 sm:space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-gradient-to-r from-white to-blue-50/10 rounded-xl p-4 border border-blue-200/50 hover:shadow-md transition-all duration-300"
                >
                  {/* Order Header */}
                  <h3 className="font-semibold text-stone-800 text-base mb-2">
                    Order ID: {order._id}
                  </h3>

                  {/* Customer Info */}
                  <p className="text-stone-700 text-sm mb-1">
                    <strong>Customer:</strong> {order.user?.name} (
                    {order.user?.email})
                  </p>
                  <p className="text-stone-700 text-sm mb-1">
                    <strong>Phone:</strong>{" "}
                    {order.user?.phone || "Not Provided"}
                  </p>

                  {/* Payment */}
                  <p className="text-stone-700 text-sm mb-1">
                    <strong>Payment:</strong> {order.paymentStatus} via{" "}
                    {order.paymentMethod}
                  </p>

                  {/* Order Status */}
                  <p className="text-stone-700 text-sm mb-1">
                    <strong>Status:</strong> {order.status} |{" "}
                    <strong>Delivered:</strong>{" "}
                    {order.isDelivered ? "Yes" : "No"}
                  </p>

                  {/* Amount */}
                  <p className="text-stone-700 text-sm mb-2">
                    <strong>Total Amount:</strong> ₹{order.totalAmount}
                  </p>

                  {/* Shipping Address */}
                  {order.shippingAddress && (
                    <div className="text-sm text-stone-700 mb-2">
                      <h4 className="font-semibold">Shipping Address:</h4>
                      <p>
                        {order.shippingAddress.fullName},{" "}
                        {order.shippingAddress.address},{" "}
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state},{" "}
                        {order.shippingAddress.country} -{" "}
                        {order.shippingAddress.pin}
                      </p>
                      <p>Phone: {order.shippingAddress.mobile}</p>
                    </div>
                  )}

                  {/* Product List */}
                  <div className="text-sm text-stone-800 mb-2">
                    <h4 className="font-semibold">Products:</h4>
                    <ul className="list-disc list-inside text-stone-700 mt-1 space-y-1">
                      {order.items.map((item, idx) => (
                        <li key={item.product?._id || idx}>
                          {item.product?.name || "Deleted Product"} ×{" "}
                          {item.quantity}{" "}
                          {item.product?.price &&
                            `(₹${item.product.price} each)`}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Profile Button */}
                  <Button
                    onClick={() => fetchCustomerProfile(order.user?._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white mt-3"
                    disabled={loadingProfile}
                  >
                    {loadingProfile ? "Loading..." : "View Customer Profile"}
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <ClipboardList className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
              </div>
              <p className="text-stone-600 text-sm sm:text-base">
                No orders found yet
              </p>
            </div>
          )}

          {/* Enhanced responsive customer profile modal */}

          {selectedCustomer && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 lg:p-6 bg-white rounded-xl shadow-lg border border-stone-200">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 space-y-2 sm:space-y-0">
                <h3 className="text-lg sm:text-xl font-semibold text-stone-800">
                  Customer Profile
                </h3>
                <Button
                  onClick={() => setSelectedCustomer(null)}
                  className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-3 py-1.5 text-sm w-full sm:w-auto"
                >
                  Close
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                User Details
                <div className="space-y-3">
                  <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                    Personal Information
                  </h4>
                  <div className="space-y-2 text-sm sm:text-base">
                    <p className="flex flex-col xs:flex-row xs:justify-between">
                      <strong className="text-stone-700">Name:</strong>
                      <span className="text-stone-600">
                        {selectedCustomer.user.name}
                      </span>
                    </p>
                    <p className="flex flex-col xs:flex-row xs:justify-between">
                      <strong className="text-stone-700">Email:</strong>
                      <span className="text-stone-600 break-all">
                        {selectedCustomer.user.email}
                      </span>
                    </p>
                    <p className="flex flex-col xs:flex-row xs:justify-between">
                      <strong className="text-stone-700">Phone:</strong>
                      <span className="text-stone-600">
                        {selectedCustomer.user.phone}
                      </span>
                    </p>
                    <p className="flex flex-col xs:flex-row xs:justify-between">
                      <strong className="text-stone-700">Registered:</strong>
                      <span className="text-stone-600 text-xs sm:text-sm">
                        {new Date(
                          selectedCustomer.user.createdAt
                        ).toLocaleDateString()}
                      </span>
                    </p>
                  </div>
                </div>
                {/* Addresses */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                    Addresses
                  </h4>
                  {selectedCustomer.addresses.length ? (
                    <div className="space-y-3">
                      {selectedCustomer.addresses.map((addr) => (
                        <div
                          key={addr._id}
                          className="bg-stone-50 rounded-lg p-3 border border-stone-200"
                        >
                          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                            {addr.street}, {addr.city}, {addr.state} -{" "}
                            {addr.pincode}
                          </p>
                          <p className="text-xs text-stone-500 mt-1">
                            Phone: {addr.phone}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-stone-500 italic">
                      No addresses found.
                    </p>
                  )}
                </div>
              </div>

              {/* Orders Section */}
              <div className="mt-4 sm:mt-6 pt-4 border-t border-stone-200">
                <h4 className="font-semibold text-stone-800 text-sm sm:text-base mb-3">
                  Order History
                </h4>
                {selectedCustomer.orders.length ? (
                  <div className="space-y-3">
                    {selectedCustomer.orders.map((order) => (
                      <div
                        key={order._id}
                        className="bg-stone-50 rounded-lg p-3 sm:p-4 border border-stone-200"
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-1 sm:space-y-0">
                          <div className="flex-1">
                            <p className="font-medium text-stone-800 text-sm sm:text-base">
                              Order #{order.id}
                            </p>
                            <p className="text-xs sm:text-sm text-stone-600">
                              Amount: ₹{order.total} • Status: {order.status} •
                              Payment: {order.paymentStatus}
                            </p>
                          </div>
                          <span className="text-xs text-stone-500 sm:ml-4 flex-shrink-0">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-stone-500 italic">
                    No orders found.
                  </p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);

export default Orders;
