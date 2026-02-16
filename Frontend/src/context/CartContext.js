import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

// localStorage helper functions
const getCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('cosmeticStoreCart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
    return [];
  }
};

const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem('cosmeticStoreCart', JSON.stringify(cartItems));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getCartFromStorage);

  // Save to localStorage whenever cartItems changes
  useEffect(() => {
    saveCartToStorage(cartItems);
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.name === product.name);
      if (existingItem) {
        const updatedItems = prevItems.map(item =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
        return updatedItems;
      }
      const newItems = [...prevItems, product];
      return newItems;
    });
  };

  const removeFromCart = (productName) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.filter(item => item.name !== productName);
      return updatedItems;
    });
  };

  const updateQuantity = (productName, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productName);
      return;
    }
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item.name === productName ? { ...item, quantity: newQuantity } : item
      );
      return updatedItems;
    });
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      getTotalPrice,
      getCartCount,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};