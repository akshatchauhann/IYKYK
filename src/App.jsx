import { Routes, Route, useLocation } from "react-router-dom";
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
// import PaymentsPage from "./pages/PaymentsPage";
import Settings from "./pages/SettingsPage";
// import ReviewPage from "./pages/ReviewPage"

// Admin Components
import AdminSignup from "./pages/Admin/AdminSignup";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";

// Import the Notification Provider
import { NotificationProvider } from "./components/common/NotificationContext";
import { RealTimeDataProvider } from "./context/realTimeDataContext";

// Hook to detect footer visibility
const useFooterVisibility = () => {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.tagName.toLowerCase() === 'footer' || 
              entry.target.querySelector('footer') ||
              entry.target.closest('footer')) {
            setIsFooterVisible(entry.isIntersecting);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of footer is visible
        rootMargin: "0px 0px -50px 0px" // Start fading a bit before footer is fully visible
      }
    );

    // Observer setup with a delay to ensure DOM is ready
    const setupObserver = () => {
      const footer = document.querySelector('footer');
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
        isFooterVisible ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        pointerEvents: isFooterVisible ? 'none' : 'auto'
      }}
    >
      <FloatingCircularText />
    </div>
  );
};

// Admin Route Wrapper - only shows content without main navbar/footer
// Admin routes get their own notification provider for admin-specific notifications
const AdminLayout = ({ children }) => (
  <NotificationProvider 
    position="top-right" 
    maxNotifications={3} // Fewer notifications for admin interface
  >
    <div className="relative">
      <CustomCursor />
      <ScrollToTop />
      {children}
    </div>
  </NotificationProvider>
);

// Main App Layout - shows navbar and footer
// Main site gets full notification features
const MainLayout = ({ children }) => (
  <NotificationProvider 
    position="top-right" 
    maxNotifications={5} // More notifications for user interactions
  >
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
      {/* Admin Routes - No navbar/footer */}
      <Route
        path="/admin/*"
        element={
          <AdminLayout>
            <Routes>
              <Route path="signup" element={<AdminSignup />} />
              <Route path="login" element={<AdminLogin />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              {/* Admin 404 */}
              <Route
                path="*"
                element={
                  <main className="min-h-screen bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="font-cormorant text-5xl font-light text-white mb-4">
                        Admin Page Not <em className="text-amber-400">Found</em>
                      </h1>
                      <p className="text-stone-300 mb-8">
                        The admin page you're looking for doesn't exist.
                      </p>
                      <a
                        href="/admin/dashboard"
                        className="inline-block px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors rounded-lg"
                      >
                        Go to Dashboard
                      </a>
                    </div>
                  </main>
                }
              />
            </Routes>
          </AdminLayout>
        }
      />

      {/* Main Site Routes - With navbar/footer */}
      <Route
        path="/*"
        element={
          <MainLayout>
            <Routes>
              {/* Main pages */}
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<About />} />
              <Route path="/userprofile" element={<UserProfile />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/addresses" element={<Addresses />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/settings" element={<Settings />} />

              {/* Category routes for shop filtering */}
              <Route path="/shop/category/:category" element={<Shop />} />
              <Route
                path="/shop/category/:category/:subcategory"
                element={<Shop />}
              />

              {/* Main site 404 */}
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
                          Go Home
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