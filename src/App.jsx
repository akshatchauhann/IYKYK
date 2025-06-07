import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import HeroSection from "./components/sections/Hero";
import CustomCursor from "./components/animations/CustomCursor";
import Home from "./pages/Home";
import Footer from "./components/common/Footer";
import Shop from "./pages/Shoppage";
import Collection from "./components/sections/Collection";
import Contact from "./components/sections/Contact";

// Admin Components
import AdminSignup from "./pages/Admin/AdminSignup";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";

// About page placeholder - you can create this later
const AboutPage = () => (
  <main className="min-h-screen bg-stone-50 pt-20">
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-cormorant text-5xl md:text-7xl font-light mb-8 text-stone-800">
          About <em className="text-amber-700">Kalaswati</em>
        </h1>
        <p className="text-xl text-stone-600 leading-relaxed">
          Coming soon - Our story of curating the world's finest art collections.
        </p>
      </div>
    </div>
  </main>
);

// Login page placeholder - you can create this later
const LoginPage = () => (
  <main className="min-h-screen bg-stone-50 pt-20">
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-md mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h1 className="font-cormorant text-3xl font-light mb-6 text-stone-800 text-center">
            Welcome Back
          </h1>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-stone-200 rounded focus:border-amber-600 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 border border-stone-200 rounded focus:border-amber-600 focus:outline-none"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-stone-800 text-white hover:bg-stone-700 transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  </main>
);

// Wishlist page placeholder
const WishlistPage = () => (
  <main className="min-h-screen bg-stone-50 pt-20">
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-cormorant text-5xl md:text-7xl font-light mb-8 text-stone-800">
          Your <em className="text-amber-700">Wishlist</em>
        </h1>
        <p className="text-xl text-stone-600 leading-relaxed">
          Save your favorite artworks for later consideration.
        </p>
      </div>
    </div>
  </main>
);

// Cart page placeholder
const CartPage = () => (
  <main className="min-h-screen bg-stone-50 pt-20">
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-cormorant text-5xl md:text-7xl font-light mb-8 text-stone-800">
          Shopping <em className="text-amber-700">Cart</em>
        </h1>
        <p className="text-xl text-stone-600 leading-relaxed">
          Review your selected artworks before purchase.
        </p>
      </div>
    </div>
  </main>
);

// Admin Route Wrapper - only shows content without main navbar/footer
const AdminLayout = ({ children }) => (
  <div className="relative">
    <CustomCursor />
    {children}
  </div>
);

// Main App Layout - shows navbar and footer
const MainLayout = ({ children }) => (
  <div className="relative">
    <CustomCursor />
    <Navbar />
    {children}
    <Footer />
  </div>
);

const App = () => {
  return (
    <Routes>
      {/* Admin Routes - No navbar/footer */}
      <Route path="/admin/*" element={
        <AdminLayout>
          <Routes>
            <Route path="signup" element={<AdminSignup />} />
            <Route path="login" element={<AdminLogin />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            {/* Admin 404 */}
            <Route path="*" element={
              <main className="min-h-screen bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="font-cormorant text-5xl font-light text-white mb-4">
                    Admin Page Not <em className="text-amber-400">Found</em>
                  </h1>
                  <p className="text-stone-300 mb-8">The admin page you're looking for doesn't exist.</p>
                  <a
                    href="/admin/dashboard"
                    className="inline-block px-8 py-4 bg-amber-600 text-white hover:bg-amber-700 transition-colors rounded-lg"
                  >
                    Go to Dashboard
                  </a>
                </div>
              </main>
            } />
          </Routes>
        </AdminLayout>
      } />

      {/* Main Site Routes - With navbar/footer */}
      <Route path="/*" element={
        <MainLayout>
          <Routes>
            {/* Main pages */}
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<AboutPage />} />
            
            {/* User pages */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
            
            {/* Category routes for shop filtering */}
            <Route path="/shop/category/:category" element={<Shop />} />
            <Route path="/shop/category/:category/:subcategory" element={<Shop />} />
            
            {/* Main site 404 */}
            <Route path="*" element={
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
                      Return Home
                    </a>
                  </div>
                </div>
              </main>
            } />
          </Routes>
        </MainLayout>
      } />
    </Routes>
  );
};

export default App;