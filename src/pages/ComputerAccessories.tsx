import { useState } from 'react';
import { ArrowLeft, Laptop, SlidersHorizontal } from 'lucide-react';
import { Product } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

interface ComputerAccessoriesProps {
  onBack: () => void;
  onViewDetails: (product: Product) => void;
}

const computerProducts: Product[] = [
  {
    id: '3',
    name: "Mechanical Keyboard",
    price: 89.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1674471361344-209ca7fbfbf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGtleWJvYXJkJTIwbW91c2V8ZW58MXx8fHwxNzY0NDU4Mjc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Computer",
    description: "RGB mechanical keyboard with hot-swappable switches and customizable macros.",
    specifications: {
      "Switch Type": "Hot-swappable Mechanical",
      "RGB Lighting": "Per-key RGB",
      "Connectivity": "USB-C & Wireless",
      "Battery Life": "40 hours (wireless)"
    },
    inStock: true
  },
  {
    id: '5',
    name: "Laptop Stand Pro",
    price: 49.99,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1623251606108-512c7c4a3507?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBzdGFuZHxlbnwxfHx8fDE3NjQ0NTI0Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Computer",
    description: "Ergonomic aluminum laptop stand with adjustable height and ventilation.",
    specifications: {
      "Material": "Aluminum Alloy",
      "Adjustability": "6 height levels",
      "Compatibility": "11-17 inch laptops",
      "Weight Capacity": "8kg"
    },
    inStock: true
  },
  {
    id: '7',
    name: "Laptop Workspace Setup",
    price: 199.99,
    rating: 4.8,
    image: "https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGRlc2t8ZW58MXx8fHwxNzY0MzYzOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Computer",
    description: "Complete workspace bundle including docking station and accessories.",
    specifications: {
      "Includes": "Dock, Stand, Cable Management",
      "Ports": "6x USB, HDMI, SD Card",
      "Display Support": "Dual 4K monitors",
      "Power Delivery": "85W"
    },
    inStock: true
  },
  {
    id: 'c1',
    name: "Wireless Gaming Mouse",
    price: 69.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Computer",
    description: "High-precision wireless gaming mouse with RGB lighting and programmable buttons.",
    specifications: {
      "DPI": "Up to 16000",
      "Buttons": "8 Programmable",
      "Battery": "70 hours",
      "RGB": "Customizable"
    },
    inStock: true
  },
  {
    id: 'c2',
    name: "USB-C Hub 7-in-1",
    price: 45.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Computer",
    description: "Multi-port USB-C hub with HDMI, USB 3.0, SD card reader, and power delivery.",
    specifications: {
      "Ports": "HDMI, 3x USB 3.0, SD/TF, USB-C PD",
      "HDMI Output": "4K@30Hz",
      "Power Delivery": "100W",
      "Material": "Aluminum"
    },
    inStock: true
  },
  {
    id: 'c3',
    name: "Webcam HD 1080p",
    price: 79.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Computer",
    description: "Full HD webcam with auto-focus, built-in microphone, and wide-angle lens.",
    specifications: {
      "Resolution": "1080p @ 30fps",
      "Field of View": "90 degrees",
      "Microphone": "Stereo Built-in",
      "Mount": "Universal Clip"
    },
    inStock: true
  },
  {
    id: 'c4',
    name: "Laptop Cooling Pad",
    price: 34.99,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1593642532400-2682810df593?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Computer",
    description: "Laptop cooling pad with 5 quiet fans and adjustable height settings.",
    specifications: {
      "Fans": "5 Ultra-quiet fans",
      "Size": "Up to 17 inch laptops",
      "USB Ports": "2 USB ports",
      "LED": "Blue LED lighting"
    },
    inStock: true
  },
  {
    id: 'c5',
    name: "Monitor Light Bar",
    price: 54.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Computer",
    description: "LED monitor light bar with adjustable brightness and color temperature.",
    specifications: {
      "Brightness": "500 Lux",
      "Color Temp": "2700K-6500K",
      "Mount": "Clip-on",
      "Power": "USB powered"
    },
    inStock: true
  },
  {
    id: 'c6',
    name: "Ergonomic Mouse Pad",
    price: 19.99,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80",
    category: "Computer",
    description: "Extra large mouse pad with wrist support and smooth surface.",
    specifications: {
      "Size": "31.5 x 11.8 inches",
      "Material": "Memory Foam + Cloth",
      "Surface": "Smooth Glide",
      "Base": "Non-slip rubber"
    },
    inStock: true
  }
];

export function ComputerAccessories({ onBack, onViewDetails }: ComputerAccessoriesProps) {
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 250]);

  const filteredProducts = computerProducts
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
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-purple-700 to-pink-700 text-white py-20">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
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
              <Laptop className="w-12 h-12" />
            </div>
            <div>
              <h1 className="text-5xl mb-2">Computer Accessories</h1>
              <p className="text-purple-100 text-xl">Upgrade your workspace and productivity</p>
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
            <SlidersHorizontal className="w-5 h-5 text-purple-600" />
            <h3 className="text-gray-900">Filters & Sorting</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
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
                max="250"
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
                max="250"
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
              <Laptop className="w-20 h-20 mx-auto" />
            </div>
            <h3 className="text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
