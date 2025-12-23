import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Features } from './components/Features';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { CartModal } from './components/CartModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AuthModal } from './components/AuthModal';
import { WishlistModal } from './components/WishlistModal';
import { MobileAccessories } from './pages/MobileAccessories';
import { ComputerAccessories } from './pages/ComputerAccessories';
import { CartProvider, Product } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { ReviewsProvider } from './context/ReviewsContext';

type Page = 'home' | 'mobile' | 'computer';

// Import all products data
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

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Render different pages
  if (currentPage === 'mobile') {
    return (
      <div className="min-h-screen">
        <Header 
          onCartClick={() => setIsCartOpen(true)}
          onWishlistClick={() => setIsWishlistOpen(true)}
          onAuthClick={() => setIsAuthOpen(true)}
          onProductSelect={setSelectedProduct}
          allProducts={allProducts}
          onNavigate={setCurrentPage}
        />
        <MobileAccessories 
          onBack={() => setCurrentPage('home')}
          onViewDetails={setSelectedProduct}
        />
        <Footer />
        
        {/* Modals */}
        <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <WishlistModal 
          isOpen={isWishlistOpen} 
          onClose={() => setIsWishlistOpen(false)}
          onViewDetails={setSelectedProduct}
        />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        <ProductDetailModal 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      </div>
    );
  }

  if (currentPage === 'computer') {
    return (
      <div className="min-h-screen">
        <Header 
          onCartClick={() => setIsCartOpen(true)}
          onWishlistClick={() => setIsWishlistOpen(true)}
          onAuthClick={() => setIsAuthOpen(true)}
          onProductSelect={setSelectedProduct}
          allProducts={allProducts}
          onNavigate={setCurrentPage}
        />
        <ComputerAccessories 
          onBack={() => setCurrentPage('home')}
          onViewDetails={setSelectedProduct}
        />
        <Footer />
        
        {/* Modals */}
        <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <WishlistModal 
          isOpen={isWishlistOpen} 
          onClose={() => setIsWishlistOpen(false)}
          onViewDetails={setSelectedProduct}
        />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        <ProductDetailModal 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onAuthClick={() => setIsAuthOpen(true)}
        onProductSelect={setSelectedProduct}
        allProducts={allProducts}
        onNavigate={setCurrentPage}
      />
      <main>
        <Hero />
        <CategorySection onNavigate={setCurrentPage} />
        <FeaturedProducts onViewDetails={setSelectedProduct} />
        <Features />
        <Newsletter />
      </main>
      <Footer />
      
      {/* Modals */}
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistModal 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)}
        onViewDetails={setSelectedProduct}
      />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <ProductDetailModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <ReviewsProvider>
            <AppContent />
          </ReviewsProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}