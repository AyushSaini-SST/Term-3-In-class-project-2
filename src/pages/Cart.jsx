import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/helpers';

const Cart = () => {
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();

  const cgst = cartTotal * 0.09;
  const sgst = cartTotal * 0.09;
  const total = cartTotal + cgst + sgst;

  if (cartItems.length === 0) {
    return (
      <div className="page-container empty-cart empty-state">
        <h2 style={{ fontFamily: 'Cinzel', marginBottom: '1rem', color: 'var(--primary-color)' }}>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-muted)' }}>Explore our exclusive collection and find something extraordinary.</p>
        <Link to="/products" className="btn-primary" style={{ display: 'inline-flex', marginTop: '2rem', width: 'auto', padding: '1rem 3rem' }}>
          Discover
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 align="center" style={{ marginBottom: '2rem' }}>Shopping Bag</h1>
      <div className="cart-layout" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="cart-items-list" style={{ flex: '1 1 60%' }}>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div className="cart-summary" style={{ flex: '1 1 30%', position: 'sticky', top: '100px' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Order Summary</h3>
          <div className="summary-row" style={{ opacity: 0.8 }}>
            <span>Subtotal (Excl. Tax)</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-row" style={{ opacity: 0.6, fontSize: '0.85rem' }}>
            <span>CGST (9%)</span>
            <span>{formatPrice(cgst)}</span>
          </div>
          <div className="summary-row" style={{ opacity: 0.6, fontSize: '0.85rem' }}>
            <span>SGST (9%)</span>
            <span>{formatPrice(sgst)}</span>
          </div>
          <div className="summary-row" style={{ opacity: 0.8 }}>
            <span>Shipping & Handling</span>
            <span>Complimentary</span>
          </div>
          <div className="summary-row summary-total" style={{ marginTop: '1rem' }}>
            <span>Grand Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button 
            className="btn-primary" 
            onClick={() => navigate('/checkout')}
            style={{ width: '100%', marginTop: '2rem' }}
          >
            Secure Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
