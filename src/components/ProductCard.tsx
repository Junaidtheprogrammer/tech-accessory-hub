import { ShoppingCart, Star, Eye, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product, useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) return;
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
      onClick={() => onViewDetails(product)}
    >
      <div className="relative overflow-hidden aspect-square">
        <ImageWithFallback 
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full">
          {product.category}
        </span>
        <div className="absolute top-3 right-3 flex gap-2">
          {isAuthenticated && (
            <button
              onClick={handleToggleWishlist}
              className={`bg-white/90 backdrop-blur-sm p-2 rounded-full transition-all hover:bg-white ${
                inWishlist ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-700'}`} />
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
          >
            <Eye className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-gray-800 mb-2">{product.name}</h3>
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-gray-600 ml-2">({product.rating})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-blue-600">${product.price.toFixed(2)}</span>
          <button 
            onClick={handleAddToCart}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
