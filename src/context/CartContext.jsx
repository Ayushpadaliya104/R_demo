import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

const cartKeyFor = (user) => `easycart_cart_${user?.id || 'guest'}`;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    // load cart for current user (or guest)
    const key = cartKeyFor(user);
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    setCartItems(stored);
  }, [user?.id]);

  const persist = (items) => {
    setCartItems(items);
    const key = cartKeyFor(user);
    localStorage.setItem(key, JSON.stringify(items));
  };

  const addToCart = (product) => {
    if (!product) return;
    const existing = cartItems.find(i => i.id === product.id);
    let updated;
    if (existing) {
      updated = cartItems.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
    } else {
      const item = {
        id: product.id,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      };
      updated = [...cartItems, item];
    }
    persist(updated);
  };

  const removeFromCart = (id) => {
    const updated = cartItems.filter(i => i.id !== id);
    persist(updated);
  };

  const increaseQuantity = (id) => {
    const updated = cartItems.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i);
    persist(updated);
  };

  const decreaseQuantity = (id) => {
    const existing = cartItems.find(i => i.id === id);
    if (!existing) return;
    let updated;
    if (existing.quantity > 1) {
      updated = cartItems.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
    } else {
      updated = cartItems.filter(i => i.id !== id);
    }
    persist(updated);
  };

  const calculateTotal = () => {
    return cartItems.reduce((s, it) => s + (it.price * it.quantity), 0);
  };

  const getCartCount = () => cartItems.reduce((c, it) => c + it.quantity, 0);

  const clearCart = () => {
    persist([]);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    calculateTotal,
    getCartCount,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
