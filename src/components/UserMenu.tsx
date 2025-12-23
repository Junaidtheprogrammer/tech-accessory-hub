import { User, Heart, LogOut, ShoppingBag } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UserMenuProps {
  onWishlistClick: () => void;
  onAuthClick: () => void;
}

export function UserMenu({ onWishlistClick, onAuthClick }: UserMenuProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isAuthenticated) {
    return (
      <button
        onClick={onAuthClick}
        className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
      >
        <User className="w-5 h-5" />
        <span className="hidden md:inline">Sign In</span>
      </button>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
      >
        {user?.avatar ? (
          <ImageWithFallback
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full"
          />
        ) : (
          <User className="w-5 h-5" />
        )}
        <span className="hidden md:inline">{user?.name}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl w-48 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-200">
            <div className="text-gray-800">{user?.name}</div>
            <div className="text-gray-500">{user?.email}</div>
          </div>
          
          <button
            onClick={() => {
              onWishlistClick();
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition"
          >
            <Heart className="w-5 h-5" />
            <span>Wishlist</span>
          </button>

          <button
            onClick={() => {
              logout();
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}
