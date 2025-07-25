import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/common/Navbar";
import CustomCursor from "./components/animations/CustomCursor";
import ScrollToTop from "./components/common/ScrollToTop";
import FloatingCircularText from "./components/common/FloatingCircularText";
import Home from "./pages/Home";
import Footer from "./components/common/Footer";
import Shop from "./pages/Shoppage";
import Contact from "./pages/ContactPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/AboutPage";
import UserProfile from "./pages/UserProfilePage";
import Cart from "./pages/CartPage";
import Orders from "./pages/OrderPage";
import ProductDetail from "./pages/ProductDetailPage";
import Addresses from "./pages/AddressesPage";
import Wishlist from "./pages/WishlistPage";
import Notifications from "./pages/NotificationsPage";
import Checkout from "./pages/CheckoutPage";
import Settings from "./pages/SettingsPage";

// Admin Pages
import AdminSignup from "./pages/Admin/AdminSignup";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";

// Contexts
import { NotificationProvider } from "./components/common/NotificationContext";
import { RealTimeDataProvider } from "./context/realTimeDataContext";

// Protected Routes
import ProtectedRoute from "./components/common/ProtectedRoutes";
import AdminRoute from "./components/common/AdminRoutes";

// Hook to detect footer visibility
const useFooterVisibility = () => {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.target.tagName.toLowerCase() === "footer" ||
            entry.target.querySelector("footer") ||
            entry.target.closest("footer")
          ) {
            setIsFooterVisible(entry.isIntersecting);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of footer is visible
        rootMargin: "0px 0px -50px 0px", // Start fading a bit before footer is fully visible
      }
    );

    // Observer setup with a delay to ensure DOM is ready
    const setupObserver = () => {
      const footer = document.querySelector("footer");
      if (footer) {
        footerObserver.observe(footer);
      } else {
        // If footer not found, try again after a short delay
        setTimeout(setupObserver, 100);
      }
    };

    setupObserver();

    return () => {
      footerObserver.disconnect();
    };
  }, []);

  return isFooterVisible;
};

// Component to conditionally show floating text with footer-aware fading
const ConditionalFloatingText = () => {
  const location = useLocation();
  const isFooterVisible = useFooterVisibility();

  // Define routes where you want to hide the floating text
  const hideFloatingTextRoutes = [
    // Add any specific routes where you don't want floating text
    // '/contact', '/about', etc.
  ];

  // Hide floating text on admin routes and specified routes
  const shouldHideFloatingText =
    location.pathname.startsWith("/admin") ||
    hideFloatingTextRoutes.includes(location.pathname);

  if (shouldHideFloatingText) return null;

  return (
    <div
      className={`transition-opacity duration-500 ease-in-out ${
        isFooterVisible ? "opacity-0" : "opacity-100"
      }`}
      style={{
        pointerEvents: isFooterVisible ? "none" : "auto",
      }}
    >
      <FloatingCircularText />
    </div>
  );
};

const AdminLayout = ({ children }) => (
  <NotificationProvider position="top-right" maxNotifications={3}>
    <div className="relative">
      <CustomCursor />
      <ScrollToTop />
      {children}
    </div>
  </NotificationProvider>
);

const MainLayout = ({ children }) => (
  <NotificationProvider position="top-right" maxNotifications={5}>
    <RealTimeDataProvider>
      <div className="relative">
        <CustomCursor />
        <ScrollToTop />
        <ConditionalFloatingText />
        <Navbar />
        {children}
        <Footer />
      </div>
    </RealTimeDataProvider>
  </NotificationProvider>
);

const App = () => {
  return (
    <Routes>
      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <AdminLayout>
            <Routes>
              <Route path="signup" element={<AdminSignup />} />
              <Route path="login" element={<AdminLogin />} />
              <Route
                path="dashboard"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="*"
                element={
                  <main className="min-h-screen bg-black text-white flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-4xl mb-4">🔒 Admin Page Not Found</h1>
                      <a
                        href="/admin/dashboard"
                        className="bg-amber-600 px-6 py-3 rounded-lg text-white hover:bg-amber-700"
                      >
                        Back to Dashboard
                      </a>
                    </div>
                  </main>
                }
              />
            </Routes>
          </AdminLayout>
        }
      />

      {/* Main App Routes */}
      <Route
        path="/*"
        element={
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<About />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/shop/category/:category" element={<Shop />} />
              <Route
                path="/shop/category/:category/:subcategory"
                element={<Shop />}
              />

              {/* Protected User Routes */}
              <Route
                path="/userprofile"
                element={
                  <ProtectedRoute>
                    <UserProfile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/addresses"
                element={
                  <ProtectedRoute>
                    <Addresses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/wishlist"
                element={
                  <ProtectedRoute>
                    <Wishlist />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notifications"
                element={
                  <ProtectedRoute>
                    <Notifications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route
                path="*"
                element={
                  <main className="min-h-screen bg-stone-50 pt-20">
                    <div className="container mx-auto px-4 py-20">
                      <div className="max-w-4xl mx-auto text-center">
                        <h1 className="font-cormorant text-5xl md:text-7xl font-light mb-8 text-stone-800">
                          Page Not <em className="text-amber-700">Found</em>
                        </h1>
                        <p className="text-xl text-stone-600 leading-relaxed mb-8">
                          The page you're looking for doesn't exist.
                        </p>
                        <a
                          href="/"
                          className="inline-block px-8 py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors rounded-lg"
                        >
                          Go to Home
                        </a>
                      </div>
                    </div>
                  </main>
                }
              />
            </Routes>
          </MainLayout>
        }
      />
    </Routes>
  );
};

export default App;
