import React, { createContext, useContext, useEffect, useState } from "react";
import socketService from "../socket/socketConnection";
import { useAuth } from "./authContext";

const RealTimeDataContext = createContext();

export const RealTimeDataProvider = ({ children }) => {
  const { user, isLoggedIn } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    if (!isLoggedIn || !user) {
      setCartCount(0);
      setWishlistCount(0);
      setNotificationCount(0);
      socketService.disconnect();
      return;
    }

    // Connect socket with user token (assuming token is stored in localStorage or similar)
    const token = localStorage.getItem("token");
    socketService.connect(token);

    // Fetch initial counts from backend APIs
    const fetchInitialCounts = async () => {
      try {
        const cartRes = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/cart/summary",
          { credentials: "include" }
        );
        const cartData = await cartRes.json();
        setCartCount(cartData.totalItems || 0);

        const wishlistRes = await fetch(
          "https://gurugramartco-156182032376.asia-south2.run.app/wishlist",
          { credentials: "include" }
        );
        const wishlistData = await wishlistRes.json();
        setWishlistCount(wishlistData.items ? wishlistData.items.length : 0);

        // Removed notifications count API call as it does not exist
        // rely on socket events for notification count updates
        // const notifRes = await fetch("https://gurugramartco-156182032376.asia-south2.run.app/notifications/count", { credentials: "include" });
        // const notifData = await notifRes.json();
        // setNotificationCount(notifData.count || 0);
      } catch (err) {
        console.error("Failed to fetch initial counts", err);
      }
    };

    fetchInitialCounts();

    // Listen for socket events
    const onCartUpdated = (data) => {
      setCartCount(data.totalItems || 0);
    };

    const onWishlistUpdated = (data) => {
      setWishlistCount(data.totalItems || 0);
    };

    const onNotificationReceived = (data) => {
      setNotificationCount((prev) => prev + 1);
    };

    socketService.on("cart-updated", onCartUpdated);
    socketService.on("wishlist-updated", onWishlistUpdated);
    socketService.on("receive-notification", onNotificationReceived);

    return () => {
      socketService.off("cart-updated", onCartUpdated);
      socketService.off("wishlist-updated", onWishlistUpdated);
      socketService.off("receive-notification", onNotificationReceived);
      socketService.disconnect();
    };
  }, [isLoggedIn, user]);

  return (
    <RealTimeDataContext.Provider
      value={{
        cartCount,
        setCartCount,
        wishlistCount,
        setWishlistCount,
        notificationCount,
      }}
    >
      {children}
    </RealTimeDataContext.Provider>
  );
};

export const useRealTimeData = () => useContext(RealTimeDataContext);
