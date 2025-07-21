import React from "react";
import { Card, CardContent, Button } from "../AdminUI";
import { Users } from "lucide-react";

const AdminCustomers = ({
  customers,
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
            Gallery Customers
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Manage your art enthusiast community
          </p>
        </div>

        {customers.length ? (
          <div className="space-y-3 sm:space-y-4">
            {customers.map((cust) => (
              <div key={cust._id || cust.email}>
                {/* Customer Card */}
                <div className="bg-gradient-to-r from-white to-blue-50/10 rounded-xl p-3 sm:p-4 lg:p-6 border border-blue-200/50 hover:shadow-md transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                    <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                      <div className="bg-blue-100 rounded-full w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center flex-shrink-0">
                        <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-600" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-stone-800 text-sm sm:text-base truncate">
                          {cust.name}
                        </h3>
                        <p className="text-stone-600 text-xs sm:text-sm truncate">
                          {cust.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => fetchCustomerProfile(cust._id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm flex-shrink-0 w-full sm:w-auto"
                        disabled={loadingProfile}
                      >
                        {loadingProfile &&
                        selectedCustomer?.user?.email === cust.email
                          ? "Loading..."
                          : "View Profile"}
                      </Button>
                      {/* Close button - only show if this customer's profile is selected */}
                      {selectedCustomer &&
                        (selectedCustomer.user._id === cust._id ||
                          selectedCustomer.user.email === cust.email) && (
                          <Button
                            onClick={() => setSelectedCustomer(null)}
                            className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-3 py-1.5 text-xs sm:text-sm w-full sm:w-auto"
                          >
                            Close
                          </Button>
                        )}
                    </div>
                  </div>
                </div>

                {/* Customer Profile Panel - Show only for the selected customer */}
                {selectedCustomer &&
                  (selectedCustomer.user._id === cust._id ||
                    selectedCustomer.user.email === cust.email) && (
                    <div className="mt-4 p-3 sm:p-4 lg:p-6 bg-white rounded-xl shadow-lg border border-stone-200">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 space-y-2 sm:space-y-0">
                        <h3 className="text-lg sm:text-xl font-semibold text-stone-800">
                          Customer Profile
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        {/* User Details */}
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
<<<<<<< HEAD
                              <strong className="text-stone-700">Registered:</strong>
                              <span className="text-stone-600 text-xs sm:text-sm">
                                {new Date(selectedCustomer.user.createdAt).toLocaleDateString()}
=======
                              <strong className="text-stone-700">
                                Registered:
                              </strong>
                              <span className="text-stone-600 text-xs sm:text-sm">
                                {new Date(
                                  selectedCustomer.user.createdAt
                                ).toLocaleDateString()}
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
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
<<<<<<< HEAD
                                    {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
=======
                                    {addr.street}, {addr.city}, {addr.state} -{" "}
                                    {addr.pincode}
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
                                  </p>
                                  <p className="text-xs text-stone-500 mt-1">
                                    Phone: {addr.phone}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
<<<<<<< HEAD
                            <p className="text-sm text-stone-500 italic">No addresses found.</p>
=======
                            <p className="text-sm text-stone-500 italic">
                              No addresses found.
                            </p>
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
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
                                key={order.id}
                                className="bg-stone-50 rounded-lg p-3 sm:p-4 border border-stone-200"
                              >
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-1 sm:space-y-0">
                                  <div className="flex-1">
                                    <p className="font-medium text-stone-800 text-sm sm:text-base">
                                      Order #{order.id}
                                    </p>
                                    <p className="text-xs sm:text-sm text-stone-600">
<<<<<<< HEAD
                                      Amount: ₹{order.total} • Status: {order.status} • Payment: {order.paymentStatus}
                                    </p>
                                  </div>
                                  <span className="text-xs text-stone-500 sm:ml-4 flex-shrink-0">
                                    {new Date(order.createdAt).toLocaleDateString()}
=======
                                      Amount: ₹{order.total} • Status:{" "}
                                      {order.status} • Payment:{" "}
                                      {order.paymentStatus}
                                    </p>
                                  </div>
                                  <span className="text-xs text-stone-500 sm:ml-4 flex-shrink-0">
                                    {new Date(
                                      order.createdAt
                                    ).toLocaleDateString()}
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
<<<<<<< HEAD
                          <p className="text-sm text-stone-500 italic">No orders found.</p>
=======
                          <p className="text-sm text-stone-500 italic">
                            No orders found.
                          </p>
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
                        )}
                      </div>
                    </div>
                  )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 sm:py-12">
            <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
            </div>
<<<<<<< HEAD
            <p className="text-stone-600 text-sm sm:text-base">No customers registered yet</p>
=======
            <p className="text-stone-600 text-sm sm:text-base">
              No customers registered yet
            </p>
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminCustomers;
