import { useWishlist } from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  return (
    <div className="page-container">
      <h1>Your Wishlist</h1>
      {wishlistItems.length === 0 ? (
        <div className="empty-state">
          Wow, so empty! Start saving your favorite items.
        </div>
      ) : (
        <div className="wishlist-grid">
          <ProductGrid products={wishlistItems} />
        </div>
      )}
    </div>
  );
};

export default Wishlist;
