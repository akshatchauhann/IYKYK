<<<<<<< HEAD
  import React from "react";
=======
import React from "react";
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
import { Card, CardContent } from "../AdminUI";
import { Bell } from "lucide-react";

const Notifications = React.memo(({ notifications }) => {
  return (
    <Card>
      <CardContent>
        <div className="mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
            Notifications
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Stay updated with gallery activities and alerts
          </p>
        </div>

        {notifications.length ? (
          <div className="space-y-3 sm:space-y-4">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className="flex items-start space-x-3 sm:space-x-4"
              >
                <div className="bg-amber-100 rounded-full p-1.5 sm:p-2 flex-shrink-0">
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-stone-800 text-sm sm:text-base">
<<<<<<< HEAD
                    {notif.type === "order" &&
                      `New Order #${notif.orderId}`}
=======
                    {notif.type === "order" && `New Order #${notif.orderId}`}
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
                    {notif.type === "user" &&
                      `New User: ${notif.userName ?? "N/A"}`}
                    {notif.type === "stock" &&
                      `Low Stock: ${notif.productName || "N/A"}`}
                    {notif.type === "payment" &&
                      `Payment Completed for Order #${notif.orderId}`}
                    {!["order", "user", "stock", "payment"].includes(
                      notif.type
                    ) && "Notification"}
                  </h3>

                  {notif.type === "order" && (
                    <>
                      <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                        Customer: {notif.user}
                      </p>
                      <p className="text-stone-600 text-xs sm:text-sm truncate">
                        Delivery Address: {notif.address}
                      </p>
                    </>
                  )}

                  {notif.type === "user" && (
                    <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                      Email: {notif.userEmail}
                    </p>
                  )}

                  {notif.type === "stock" && (
                    <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                      Stock Left: {notif.stock ?? "N/A"}
                    </p>
                  )}

                  {notif.type === "payment" && (
                    <p className="text-stone-600 mt-1 text-xs sm:text-sm truncate">
                      Amount: ₹{notif.amount}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 sm:py-12">
            <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Bell className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
            </div>
            <p className="text-stone-600 text-sm sm:text-base">
              No new notifications
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
});

export default Notifications;
