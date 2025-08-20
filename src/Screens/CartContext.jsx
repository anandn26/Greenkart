import React, { createContext, useState } from 'react';
 

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

   
  const addToCart = (plant) => {
    const exists = cartItems.find(item => item.id === plant.id);
    if (exists) {
      console.log('Item already in cart:', plant.name);
      return false;   
    } else {
      setCartItems(prevItems => [...prevItems, plant]);
      
      return true;    
    }
  };

 
  const removeFromCart = (plantId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== plantId));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
