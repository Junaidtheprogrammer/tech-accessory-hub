import { ProductCard } from './ProductCard';
import { Product } from '../context/CartContext';
import { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';

interface FeaturedProductsProps {
  onViewDetails: (product: Product) => void;
}

export function FeaturedProducts({ onViewDetails }: FeaturedProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [priceRange, setPriceRange] = useState<string>('all');

  const allProducts: Product[] = [
    {
      id: '1',
      name: "Wireless Pro Headphones",
      price: 149.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzY0NDA1NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Audio",
      description: "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
      specifications: {
        "Battery Life": "30 hours",
        "Connectivity": "Bluetooth 5.0",
        "Noise Cancellation": "Active ANC",
        "Weight": "250g"
      },
      inStock: true
    },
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
      id: '4',
      name: "True Wireless Earbuds",
      price: 79.99,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MXx8fHwxNzY0NDE0NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Audio",
      description: "Compact wireless earbuds with superior sound quality and touch controls.",
      specifications: {
        "Battery Life": "6 hours + 24h case",
        "Water Resistance": "IPX5",
        "Driver Size": "10mm",
        "Charging": "USB-C Fast Charging"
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
    }
  ];

  const categories = ['All', 'Mobile', 'Computer', 'Audio'];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...allProducts];

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by price range
    if (priceRange !== 'all') {
      if (priceRange === 'under50') {
        filtered = filtered.filter(p => p.price < 50);
      } else if (priceRange === '50to100') {
        filtered = filtered.filter(p => p.price >= 50 && p.price <= 100);
      } else if (priceRange === 'over100') {
        filtered = filtered.filter(p => p.price > 100);
      }
    }

    // Sort products
    if (sortBy === 'priceLow') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceHigh') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [selectedCategory, sortBy, priceRange]);

  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-gray-800 mb-4">Featured Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Check out our most popular and highly-rated accessories
          </p>
        </div>

        {/* Filters and Sorting */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-5 h-5 text-blue-600" />
            <h3 className="text-gray-800">Filter & Sort</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div>
              <label className="text-gray-700 mb-2 block flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg transition ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="text-gray-700 mb-2 block">Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">All Prices</option>
                <option value="under50">Under $50</option>
                <option value="50to100">$50 - $100</option>
                <option value="over100">Over $100</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="text-gray-700 mb-2 block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="featured">Featured</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-gray-600">
            Showing {filteredAndSortedProducts.length} product{filteredAndSortedProducts.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>

        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setPriceRange('all');
                setSortBy('featured');
              }}
              className="mt-4 text-blue-600 hover:text-blue-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
