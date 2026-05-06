'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { getWishlist, addToWishlist, removeFromWishlist, clearWishlist } from '@/app/actions';
import { useAuth } from './AuthProvider';

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt?: string;
  category: string;
  inStock: boolean;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => Promise<void>;
  isLoading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: Readonly<{ children: ReactNode }>) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Fetch wishlist from database on mount and when user changes
  useEffect(() => {
    async function loadWishlist() {
      if (!user?.id) {
        setWishlist([]);
        setIsInitialized(true);
        return;
      }

      setIsLoading(true);
      try {
        const items = await getWishlist(user.id);
        setWishlist(items);
      } catch (err) {
        console.error('Failed to load wishlist from database:', err);
      } finally {
        setIsLoading(false);
        setIsInitialized(true);
      }
    }

    loadWishlist();
  }, [user?.id]);

  const handleAddToWishlist = async (item: WishlistItem) => {
    if (!user?.id) {
      console.error('User not authenticated');
      return;
    }

    setIsLoading(true);
    try {
      const result = await addToWishlist(user.id, item.id);
      if (result.success) {
        setWishlist((prev) => {
          if (prev.some((i) => i.id === item.id)) return prev;
          return [...prev, item];
        });
      }
    } catch (err) {
      console.error('Failed to add to wishlist:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (productId: string) => {
    if (!user?.id) {
      console.error('User not authenticated');
      return;
    }

    setIsLoading(true);
    try {
      const result = await removeFromWishlist(user.id, productId);
      if (result.success) {
        setWishlist((prev) => prev.filter((item) => item.id !== productId));
      }
    } catch (err) {
      console.error('Failed to remove from wishlist:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const isInWishlistCheck = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const handleClearWishlist = async () => {
    if (!user?.id) {
      console.error('User not authenticated');
      return;
    }

    setIsLoading(true);
    try {
      const result = await clearWishlist(user.id);
      if (result.success) {
        setWishlist([]);
      }
    } catch (err) {
      console.error('Failed to clear wishlist:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const wishlistValue = useMemo(() => ({
    wishlist,
    addToWishlist: handleAddToWishlist,
    removeFromWishlist: handleRemoveFromWishlist,
    isInWishlist: isInWishlistCheck,
    clearWishlist: handleClearWishlist,
    isLoading
  }), [wishlist, isLoading]);

  return (
    <WishlistContext.Provider value={wishlistValue}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
