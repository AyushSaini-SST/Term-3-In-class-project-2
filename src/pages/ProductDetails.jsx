import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { formatPrice } from '../utils/helpers';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();
  const { inWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to fetch product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="loader">Loading product details...</div>;
  if (error || !product) return <div className="error-state">{error || 'Product not found'}</div>;

  const isWishlisted = inWishlist(product.id);

  return (
    <motion.div 
      className="page-container product-details-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Link to="/products" className="back-link" style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem', color: 'var(--text-muted)'}}>
        <FiArrowLeft /> Back to Collection
      </Link>
      
      <div className="product-details-container" style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
        <div className="product-details-image" style={{ flex: '1 1 400px', background: 'white', padding: '3rem', border: '1px solid var(--border-color)'}}>
          <img src={product.image} alt={product.title} style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }} />
        </div>
        
        <div className="product-details-info" style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <span className="product-category" style={{ fontFamily: 'Cinzel', color: 'var(--primary-color)', letterSpacing: '0.2em' }}>{product.category}</span>
          <h1 className="product-details-title" style={{ fontSize: '2.5rem', fontWeight: 300 }}>{product.title}</h1>
          
          <div className="product-meta-large" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <span className="product-price-large" style={{ fontFamily: 'Cinzel', fontSize: '2rem', color: 'var(--primary-color)' }}>{formatPrice(product.price)}</span>
            <span className="product-rating-large" style={{ color: 'var(--text-muted)' }}>★ {product.rating?.rate} ({product.rating?.count} Reviews)</span>
          </div>
          
          <p className="product-description" style={{ lineHeight: 1.8, color: 'var(--text-main)', opacity: 0.9 }}>{product.description}</p>
          
          <div className="product-actions-large" style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button className="btn-primary btn-large" onClick={() => addToCart(product)}>
              <FiShoppingCart size={18} />
              <span>Add to Cart</span>
            </button>
            <button 
              className={`btn-secondary btn-large ${isWishlisted ? 'wishlist-active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <FiHeart size={18} fill={isWishlisted ? 'var(--primary-color)' : 'none'} color={isWishlisted ? 'var(--primary-color)' : 'currentColor'}/>
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
