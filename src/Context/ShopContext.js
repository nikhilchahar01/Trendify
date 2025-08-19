import React, { createContext, useState } from 'react';
import all_product from '../Components/Assets/all_product';

export const ShopContext = createContext();

export const ShopContextProvider = ({ children }) => {
  const allProducts = all_product;

  const [cartItems, setCartItems] = useState({});

  // ➕ Add to Cart
  const addToCart = (productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: prev[productId] ? prev[productId] + 1 : 1,
    }));
  };

  // ➖ Remove from Cart
  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const updatedCart = { ...prev };
      if (updatedCart[productId] > 1) {
        updatedCart[productId] -= 1;
      } else {
        delete updatedCart[productId];
      }
      return updatedCart;
    });
  };

  // 🧹 Clear entire Cart
  const clearCart = () => {
    setCartItems({});
  };

  // 🔢 Get Total Item Count
  const getTotalCartCount = () => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  };

  return (
    <ShopContext.Provider
      value={{
        allProducts,
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getTotalCartCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
