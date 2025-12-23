import { useState } from 'react';
import { ArrowLeft, Smartphone, SlidersHorizontal } from 'lucide-react';
import { Product } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

interface MobileAccessoriesProps {
  onBack: () => void;
  onViewDetails: (product: Product) => void;
}

const mobileProducts: Product[] = [
  {
    id: '2',
    name: "Premium Phone Case",
    price: 29.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1535157412991-2ef801c1748b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNhc2V8ZW58MXx8fHwxNzY0Mzg0NjI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Mobile",
    description: "Durable and stylish phone case with military-grade drop protection.",
    specifications: {
      "Material": "TPU + Polycarbonate",
      "Protection": "Military Grade",
      "Compatibility": "iPhone 14/15 Pro",
      "Wireless Charging": "Compatible"
    },
    inStock: true
  },
  {
    id: '6',
    name: "Fast Charging Cable",
    price: 19.99,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1731616103600-3fe7ccdc5a59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNoYXJnZXIlMjBjYWJsZXxlbnwxfHx8fDE3NjQ0MDQ5MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Mobile",
    description: "Braided USB-C cable with fast charging support up to 100W.",
    specifications: {
      "Length": "2 meters",
      "Material": "Braided Nylon",
      "Power Output": "100W PD",
      "Durability": "10,000+ bends"
    },
    inStock: true
  },
  {
    id: '8',
    name: "Smart Phone Accessories Kit",
    price: 59.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1756575681817-e497cb0a5cec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzY0MzU0Nzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Mobile",
    description: "Essential smartphone accessories bundle with charger, case, and screen protector.",
    specifications: {
      "Includes": "Case, Charger, Screen Protector",
      "Charger Output": "20W Fast Charging",
      "Screen Protection": "Tempered Glass 9H",
      "Case Material": "Silicone + TPU"
    },
    inStock: true
  },
  {
    id: 'm1',
    name: "Wireless Charging Pad",
    price: 39.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1591290619762-d6f89b0e4b92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Mobile",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    specifications: {
      "Power Output": "15W Fast Charge",
      "Compatibility": "Qi-enabled devices",
      "Safety": "Overcharge Protection",
      "LED Indicator": "Yes"
    },
    inStock: true
  },
  {
    id: 'm2',
    name: "Phone Screen Protector",
    price: 14.99,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Mobile",
    description: "Tempered glass screen protector with 9H hardness and oleophobic coating.",
    specifications: {
      "Hardness": "9H Tempered Glass",
      "Thickness": "0.33mm",
      "Coating": "Oleophobic",
      "Installation": "Bubble-free"
    },
    inStock: true
  },
  {
    id: 'm3',
    name: "Phone Ring Holder",
    price: 9.99,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Mobile",
    description: "360° rotating phone ring holder and kickstand for secure grip.",
    specifications: {
      "Rotation": "360 degrees",
      "Material": "Metal + Adhesive",
      "Function": "Holder + Kickstand",
      "Compatibility": "Universal"
    },
    inStock: true
  },
  {
    id: 'm4',
    name: "Car Phone Mount",
    price: 24.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Mobile",
    description: "Magnetic car phone mount with 360° rotation and strong grip.",
    specifications: {
      "Mount Type": "Air Vent Magnetic",
      "Rotation": "360 degrees",
      "Grip Strength": "Super Strong",
      "Installation": "Tool-free"
    },
    inStock: true
  },
  {
    id: 'm5',
    name: "Power Bank 20000mAh",
    price: 49.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Mobile",
    description: "High-capacity power bank with dual USB ports and fast charging.",
    specifications: {
      "Capacity": "20000mAh",
      "Ports": "2x USB-A, 1x USB-C",
      "Input/Output": "18W Fast Charge",
      "LED Display": "Battery Percentage"
    },
    inStock: true
  }
];

export function MobileAccessories({ onBack, onViewDetails }: MobileAccessoriesProps) {
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);

  const filteredProducts = mobileProducts
    .filter(product => product.price >= priceRange[0] && product.price <= priceRange[1])
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white py-20">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl border border-white/30">
              <Smartphone className="w-12 h-12" />
            </div>
            <div>
              <h1 className="text-5xl mb-2">Mobile Accessories</h1>
              <p className="text-blue-100 text-xl">Everything you need for your smartphone</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              {filteredProducts.length} Products
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              Free Shipping Available
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-5 h-5 text-blue-600" />
            <h3 className="text-gray-900">Filters & Sorting</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Min Price: ${priceRange[0]}</label>
              <input
                type="range"
                min="0"
                max="200"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Max Price: ${priceRange[1]}</label>
              <input
                type="range"
                min="0"
                max="200"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              <Smartphone className="w-20 h-20 mx-auto" />
            </div>
            <h3 className="text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
