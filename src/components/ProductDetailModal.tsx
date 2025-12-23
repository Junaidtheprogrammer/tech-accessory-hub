import { X, Star, ShoppingCart, Check, Truck, Shield, Heart } from 'lucide-react';
import { Product, useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { ReviewSection } from './ReviewSection';
import { useReviews } from '../context/ReviewsContext';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { getAverageRating, getReviewCount } = useReviews();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!isOpen || !product) return null;

  const inWishlist = isInWishlist(product.id);
  const averageRating = getAverageRating(product.id);
  const reviewCount = getReviewCount(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div>
              <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full">
                  {product.category}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100 border-2 border-transparent hover:border-blue-600 cursor-pointer transition">
                    <ImageWithFallback
                      src={product.image}
                      alt={`${product.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Details Section */}
            <div>
              <h2 className="text-gray-800 mb-4">{product.name}</h2>
              
              {/* Rating */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(averageRating || product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 ml-2">
                    {(averageRating || product.rating).toFixed(1)} ({reviewCount > 0 ? reviewCount : Math.floor(Math.random() * 500 + 100)} reviews)
                  </span>
                </div>
                {isAuthenticated && (
                  <button
                    onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                      inWishlist 
                        ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? 'fill-red-500' : ''}`} />
                    {inWishlist ? 'Saved' : 'Save'}
                  </button>
                )}
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-blue-600 text-3xl">${product.price.toFixed(2)}</span>
                <span className="text-gray-500 line-through ml-3">
                  ${(product.price * 1.3).toFixed(2)}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6">
                {product.description || `Premium ${product.category.toLowerCase()} accessory designed for maximum performance and durability. Features cutting-edge technology and superior build quality.`}
              </p>

              {/* Specifications */}
              {product.specifications && (
                <div className="mb-6">
                  <h3 className="text-gray-800 mb-3">Specifications</h3>
                  <div className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600">{key}:</span>
                        <span className="text-gray-800">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-6">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-green-600">In Stock</span>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="text-gray-700 mb-2 block">Quantity:</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                  >
                    -
                  </button>
                  <span className="w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-3 rounded-lg transition flex items-center justify-center gap-2 mb-4 ${
                  addedToCart 
                    ? 'bg-green-600 text-white' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </>
                )}
              </button>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-600">Free Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-600">1 Year Warranty</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="px-8 pb-8">
            <ReviewSection productId={product.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
