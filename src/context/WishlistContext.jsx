import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

const wishlistKeyFor = (user) => `easycart_wishlist_${user?.id || 'guest'}`;

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const key = wishlistKeyFor(user);
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    setWishlistItems(stored);
  }, [user?.id]);

  const persist = (items) => {
    setWishlistItems(items);
    const key = wishlistKeyFor(user);
    localStorage.setItem(key, JSON.stringify(items));
  };

  const addToWishlist = (product) => {
    if (!product) return;
    if (wishlistItems.some(i => i.id === product.id)) return;
    const item = {
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image
    };
    persist([...wishlistItems, item]);
  };

  const removeFromWishlist = (productId) => {
    const updated = wishlistItems.filter(i => i.id !== productId);
    persist(updated);
  };

  const isInWishlist = (productId) => wishlistItems.some(item => item.id === productId);

  const getWishlistCount = () => wishlistItems.length;

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getWishlistCount
  };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  return context;
};
