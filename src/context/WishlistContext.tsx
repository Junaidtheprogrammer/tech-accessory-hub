import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from './CartContext';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const storedWishlist = localStorage.getItem(`wishlist_${user.id}`);
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }
    } else {
      setWishlist([]);
    }
  }, [user]);

  const addToWishlist = (product: Product) => {
    if (!user) return;
    
    setWishlist(prev => {
      if (prev.find(p => p.id === product.id)) {
        return prev;
      }
      const updated = [...prev, product];
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromWishlist = (productId: string) => {
    if (!user) return;

    setWishlist(prev => {
      const updated = prev.filter(p => p.id !== productId);
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(updated));
      return updated;
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(p => p.id === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
