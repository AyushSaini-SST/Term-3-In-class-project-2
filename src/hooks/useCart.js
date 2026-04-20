import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  
  const { cartItems, addToCart, removeFromCart, updateQuantity, clearCart } = context;
  
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return { cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount };
};
