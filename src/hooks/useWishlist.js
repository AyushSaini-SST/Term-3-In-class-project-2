import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const useWishlist = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useWishlist must be used within a CartProvider');
  }
  
  const { wishlistItems, toggleWishlist } = context;
  const inWishlist = (id) => wishlistItems.some(item => item.id === id);

  return { wishlistItems, toggleWishlist, inWishlist };
};
