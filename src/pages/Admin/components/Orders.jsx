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
                  <div className="mb-3">
                    <h3 className="font-semibold text-stone-800 text-base">
                      Order ID: {order._id}
                    </h3>
                    <p className="text-stone-600 text-sm">
                      Customer: {order.user?.name} ({order.user?.email})<br />
                      Phone: {order.shippingAddress?.phone}
                    </p>
                  </div>

                  <div className="mb-3 text-sm">
                    <h4 className="font-semibold text-stone-800">Products:</h4>
                    <ul className="list-disc list-inside text-stone-700 space-y-1 mt-1">
                      {order.products?.map((item) => (
                        <li key={item.productId}>
                          {item.name} × {item.quantity} (₹{item.price} each)
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-3 text-sm text-stone-700">
                    <p>
                      <span className="font-semibold">Payment:</span>{" "}
                      {order.paymentStatus} via {order.paymentMode}
                    </p>
                    <p>
                      <span className="font-semibold">Total Amount:</span> ₹
                      {order.total}
                    </p>
                  </div>

                  <div className="mb-3 text-sm text-stone-700">
                    <h4 className="font-semibold">Shipping Address:</h4>
                    <p className="text-stone-600">
                      {order.shippingAddress?.street},{" "}
                      {order.shippingAddress?.city},{" "}
                      {order.shippingAddress?.state} -{" "}
                      {order.shippingAddress?.pincode}
                    </p>
                  </div>

                  <Button
                    onClick={() => fetchCustomerProfile(order.user?._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white mt-3"
                  >
                    View Customer Profile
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
