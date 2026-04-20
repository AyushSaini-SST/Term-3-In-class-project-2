import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiSearch } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/logo.png" alt="AURA Logo" style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover' }} />
          <h2>AURA</h2>
        </Link>
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
        </nav>
        <div className="navbar-actions">
          <Link to="/products" className="icon-btn" aria-label="Search">
            <FiSearch />
          </Link>
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <FiHeart />
          </Link>
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <FiShoppingCart />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
