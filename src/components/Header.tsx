import { ShoppingCart, Menu, X, Search as SearchIcon, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart, Product } from '../context/CartContext';
import { SearchBar } from './SearchBar';
import { UserMenu } from './UserMenu';

interface HeaderProps {
  onCartClick: () => void;
  onWishlistClick: () => void;
  onAuthClick: () => void;
  onProductSelect: (product: Product) => void;
  allProducts: Product[];
  onNavigate?: (page: 'home' | 'mobile' | 'computer') => void;
}

export function Header({ onCartClick, onWishlistClick, onAuthClick, onProductSelect, allProducts, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { getCartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
        : 'bg-white/80 backdrop-blur-md shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Banner */}
        <div className="border-b border-gray-200/50 py-2 text-center">
          <div className="flex items-center justify-center gap-2 text-blue-600">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="text-sm">Free Shipping on Orders Over $50 • 30-Day Money Back Guarantee</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
        </div>

        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0 group cursor-pointer">
            <div className="relative">
              <h1 className="text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
                TechAccessory
              </h1>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></div>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:block flex-1 max-w-xl">
            <SearchBar products={allProducts} onProductSelect={onProductSelect} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <button 
              onClick={() => onNavigate?.('home')}
              className="text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
            </button>
            <button 
              onClick={() => onNavigate?.('mobile')}
              className="text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 relative group"
            >
              Mobile
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
            </button>
            <button 
              onClick={() => onNavigate?.('computer')}
              className="text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 relative group"
            >
              Computer
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className="md:hidden text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-110"
            >
              <SearchIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={onCartClick}
              className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-110 relative group"
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {getCartCount()}
                </span>
              )}
            </button>
            <div className="hidden md:block">
              <UserMenu onWishlistClick={onWishlistClick} onAuthClick={onAuthClick} />
            </div>
            <button 
              className="md:hidden text-gray-700 hover:text-blue-600 transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {showSearch && (
          <div className="md:hidden py-3 border-t animate-in slide-in-from-top duration-300">
            <SearchBar products={allProducts} onProductSelect={onProductSelect} />
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t animate-in slide-in-from-top duration-300">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => {
                  onNavigate?.('home');
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-blue-600 transition py-2 px-4 rounded-lg hover:bg-blue-50 text-left"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('mobile');
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-blue-600 transition py-2 px-4 rounded-lg hover:bg-blue-50 text-left"
              >
                Mobile
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('computer');
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-blue-600 transition py-2 px-4 rounded-lg hover:bg-blue-50 text-left"
              >
                Computer
              </button>
              <div className="pt-3 border-t px-4">
                <UserMenu onWishlistClick={onWishlistClick} onAuthClick={onAuthClick} />
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}