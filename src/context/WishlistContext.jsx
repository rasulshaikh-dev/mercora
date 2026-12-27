import { createContext, useContext, useEffect, useState } from 'react';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../utils/storage.js';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = getStorageItem(STORAGE_KEYS.WISHLIST, []);
    return Array.isArray(stored) ? stored.filter((item) => item && item.id !== undefined) : [];
  });

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.WISHLIST, items);
  }, [items]);

  function isInWishlist(id) {
    return items.some((item) => String(item.id) === String(id));
  }

  function addToWishlist(product) {
    if (!product || product.id === undefined) {
      return false;
    }
    setItems((prev) => {
      if (prev.some((item) => String(item.id) === String(product.id))) {
        return prev;
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: Number(product.price) || 0,
          discountPercentage: Number(product.discountPercentage) || 0,
          rating: Number(product.rating) || 0,
          brand: product.brand || '',
          category: product.category || '',
          stock: Number(product.stock) || 0,
          thumbnail: product.thumbnail || product.images?.[0] || '',
        },
      ];
    });
    return true;
  }

  function removeFromWishlist(id) {
    setItems((prev) => prev.filter((item) => String(item.id) !== String(id)));
  }

  function toggleWishlist(product) {
    if (!product || product.id === undefined) {
      return false;
    }
    const alreadySaved = items.some((item) => String(item.id) === String(product.id));
    if (alreadySaved) {
      removeFromWishlist(product.id);
      return false;
    }
    addToWishlist(product);
    return true;
  }

  return (
    <WishlistContext.Provider
      value={{
        items,
        wishlistCount: items.length,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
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
