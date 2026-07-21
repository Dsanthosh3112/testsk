import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    // Load existing cart from localStorage on initialization
    const savedCart = localStorage.getItem('sk_masala_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    // Sync cart to localStorage whenever it changes
    localStorage.setItem('sk_masala_cart', JSON.stringify(cart));
  }, [cart]);

  // Add item to cart (with selected weight/variant and quantity)
  const addToCart = (product, selectedWeight, quantity = 1) => {
    setCart((prevCart) => {
      // Create a unique key based on ID and selected weight variant
      const existingItemIndex = prevCart.findIndex(
        (item) => item._id === product._id && item.selectedWeight === selectedWeight
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        const updatedQuantity = newCart[existingItemIndex].quantity + quantity;

        // Safety check: If quantity drops to 0 or less, remove the item completely
        if (updatedQuantity <= 0) {
          return prevCart.filter(
            (item) => !(item._id === product._id && item.selectedWeight === selectedWeight)
          );
        }

        newCart[existingItemIndex].quantity = updatedQuantity;
        return newCart;
      }

      // FIXED: Look inside availablePacks (size/price) instead of prices (weight/price)
      const packObject = product.availablePacks?.find((p) => p.size === selectedWeight);
      
      // Convert the retrieved price safely to a Number to avoid any string math errors
      const price = packObject ? Number(packObject.price) : Number(product.price || 0);

      return [...prevCart, { ...product, selectedWeight, price, quantity }];
    });
  };

  // Remove item from cart
  const removeFromCart = (productId, selectedWeight) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item._id === productId && item.selectedWeight === selectedWeight))
    );
  };

  // Clear entire cart
  const clearCart = () => setCart([]);

  // Calculate totals
  const getCartCount = () => cart.reduce((total, item) => total + item.quantity, 0);
  const getCartTotal = () => cart.reduce((total, item) => total + Number(item.price || 0) * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartCount, getCartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);