import React from "react";
import { Card, CardContent } from "../AdminUI";
import { TrendingUp, BarChart, Image as ImageIcon } from "lucide-react";

const AdminAnalytics = ({ analytics, customers }) => {
  return (
    <Card>
      <CardContent>
        <div className="mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
            Gallery Analytics
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Insights into your art business performance
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-xl p-4 sm:p-6 border border-emerald-200/50">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                Total Orders
              </h3>
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-emerald-600">
              {analytics.totalOrders || 0}
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-4 sm:p-6 border border-amber-200/50">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                Total Revenue
              </h3>
              <BarChart className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-600">
              ₹{analytics.totalRevenue || 0}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-4 sm:p-6 border border-purple-200/50 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
                Featured Artist
              </h3>
              <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
            </div>
            <p className="text-lg sm:text-xl font-bold text-purple-600 truncate">
              {analytics.topArtist || "N/A"}
            </p>
          </div>
        </div>

        {/* Additional Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 sm:p-6 border border-blue-200/50">
            <h3 className="font-semibold text-stone-800 text-sm sm:text-base mb-4">
              Monthly Performance
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">This Month</span>
                <span className="font-medium text-stone-800">
                  ₹{analytics.monthlyRevenue || 0}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Orders</span>
                <span className="font-medium text-stone-800">
                  {analytics.monthlyOrders || 0}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-rose-50 to-white rounded-xl p-4 sm:p-6 border border-rose-200/50">
            <h3 className="font-semibold text-stone-800 text-sm sm:text-base mb-4">
              Customer Insights
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Total Customers</span>
                <span className="font-medium text-stone-800">
                  {customers.length}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">New This Month</span>
                <span className="font-medium text-stone-800">
                  {analytics.newCustomers || 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminAnalytics;
