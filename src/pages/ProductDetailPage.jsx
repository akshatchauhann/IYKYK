/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Check,
  Loader2,
} from "lucide-react";
import { useCart } from "../components/common/Addtocart"; // ✅ Update the path if needed

// ✅ Get wishlist from localStorage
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
  const [selectedImage, setSelectedImage] = useState(0);

  const {
    addToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();

  const isFavorited = wishlist.has(id);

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

    try {
      await addToCart(product._id || product.id, quantity, {
        name: product.name || product.title,
        artist: product.artist,
        price: product.price,
        image: product.images?.[0],
      });
    } catch (err) {
      console.error("Add to cart failed:", err.message);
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
      <div className="container mx-auto px-4 max-w-6xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative w-full overflow-hidden rounded-lg shadow border">
              <img
                src={product.images?.[selectedImage]}
                alt={product.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded border-2 overflow-hidden transition-all duration-200 ${
                      selectedImage === index
                        ? "border-amber-600"
                        : "border-stone-200 hover:border-stone-400"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`thumb-${index}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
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

            {/* Quantity Controls */}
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

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={cartLoading}
              className={`w-full py-4 rounded-lg font-medium flex items-center justify-center space-x-3 ${
                cartLoading
                  ? "bg-stone-400 text-white cursor-not-allowed"
                  : "bg-amber-600 text-white hover:bg-amber-700"
              }`}
            >
              {cartLoading ? (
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
