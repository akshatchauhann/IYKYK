/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Heart, ShoppingBag, Check, Loader2 } from "lucide-react";
import { useCart } from "../components/common/Addtocart"; // ✅ adjust path as needed

const getStoredWishlist = () => {
  try {
    const stored = localStorage.getItem("wishlist");
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const initialArtwork = location.state?.artwork || null;

  const [product, setProduct] = useState(initialArtwork);
  const [isLoading, setIsLoading] = useState(!initialArtwork);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(getStoredWishlist());
  const [localLoading, setLocalLoading] = useState(false);

  const isFavorited = wishlist.has(id);

  const {
    addToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();

  useEffect(() => {
    if (initialArtwork) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5005/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product.");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setLocalLoading(true);

    try {
      await addToCart(product._id || product.id, quantity, {
        name: product.name || product.title,
        artist: product.artist,
        price: product.price,
        image: product.images?.[0],
      });
    } catch (err) {
      console.error("Add to cart failed:", err.message);
    } finally {
      setLocalLoading(false);
    }
  };

  const toggleFavorite = () => {
    const updated = new Set(wishlist);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(Array.from(updated)));
  };

  if (isLoading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center text-red-500 py-20">{error}</div>;
  if (!product) return null;

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="container mx-auto px-4 max-w-5xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="w-full overflow-hidden rounded-lg shadow">
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-serif text-stone-800">
                  {product.title || product.name}
                </h1>
                <p className="text-stone-600 text-lg">by {product.artist}</p>
              </div>
              <button
                onClick={toggleFavorite}
                className={`p-2 rounded-full border transition-all duration-300 ${
                  isFavorited
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "bg-white border-stone-200 text-stone-600 hover:border-red-200 hover:text-red-600"
                }`}
              >
                <Heart
                  className={`w-6 h-6 ${isFavorited ? "fill-current" : ""}`}
                />
              </button>
            </div>

            <div className="text-2xl text-stone-800 font-semibold">
              ${product.price.toLocaleString()}
              {product.discount && product.discount > 0 && (
                <span className="text-sm text-red-600 ml-2">
                  -{product.discount}%
                </span>
              )}
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {product.description || "No description available."}
            </p>

            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-stone-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-stone-100 transition-colors"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-3">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-stone-100 transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-stone-600">
                Total: ${(product.price * quantity).toLocaleString()}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={cartLoading || localLoading}
              className={`w-full py-4 rounded-lg font-medium flex items-center justify-center space-x-3 ${
                cartLoading || localLoading
                  ? "bg-stone-400 text-white cursor-not-allowed"
                  : "bg-amber-600 text-white hover:bg-amber-700"
              }`}
            >
              {cartLoading || localLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            {cartError && (
              <p className="text-red-600 text-sm mt-2">{cartError}</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailPage;
// Note: Ensure to adjust the import path for useCart based on your project structure.
// This component assumes that the product data structure includes fields like title, artist, price, images