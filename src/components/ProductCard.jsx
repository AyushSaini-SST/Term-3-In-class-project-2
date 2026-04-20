import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { formatPrice } from '../utils/helpers';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { inWishlist, toggleWishlist } = useWishlist();
  
  const isWishlisted = inWishlist(product.id);

  return (
    <motion.div 
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <div className="product-image-container">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        </Link>
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle Wishlist"
        >
          <FiHeart fill={isWishlisted ? 'var(--danger)' : 'none'} color={isWishlisted ? 'var(--danger)' : 'currentColor'} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-title">{product.title}</h3>
        </Link>
        <div className="product-meta">
          <span className="product-price">{formatPrice(product.price)}</span>
          <span className="product-rating">★ {product.rating?.rate} ({product.rating?.count})</span>
        </div>
        <button className="btn-primary" onClick={() => addToCart(product)}>
          <FiShoppingCart size={16} />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
