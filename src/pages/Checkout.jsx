import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { toast } from 'react-toastify';
import { formatPrice } from '../utils/helpers';

const schema = yup.object({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().required('Zip Code is required'),
  cardNumber: yup.string().required('Card number is required').min(16, 'Card must be 16 digits'),
  expiry: yup.string().required('Expiration date is required'),
  cvv: yup.string().required('CVV is required').min(3, 'CVV must be at least 3 digits')
}).required();

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const cgst = cartTotal * 0.09;
  const sgst = cartTotal * 0.09;
  const total = cartTotal + cgst + sgst;

  const onSubmit = (data) => {
    toast.success('Transaction Successful. Welcome to exclusivity.', { autoClose: 4000 });
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="page-container empty-cart empty-state">
        <h2 style={{ fontFamily: 'Cinzel' }}>Your cart is empty</h2>
        <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', width: 'auto' }}>
          Return to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 align="center" style={{ marginBottom: '2rem' }}>Secure Checkout</h1>
      <div className="checkout-layout" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="checkout-form-container" style={{ flex: '1 1 60%' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Shipping & Payment Details</h3>
          <form className="checkout-form" onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Full Name</label>
              <input {...register('fullName')} placeholder="Enter your full name" />
              <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.fullName?.message}</span>
            </div>
            
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Email Address</label>
              <input {...register('email')} placeholder="name@domain.com" />
              <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.email?.message}</span>
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Shipping Address</label>
              <input {...register('address')} placeholder="123 Luxury Avenue" />
              <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.address?.message}</span>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group flex-1" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label>City</label>
                <input {...register('city')} placeholder="Mumbai" />
                <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.city?.message}</span>
              </div>
              <div className="form-group flex-1" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label>Pincode</label>
                <input {...register('zipCode')} placeholder="400001" />
                <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.zipCode?.message}</span>
              </div>
            </div>

            <h4 className="payment-heading" style={{ marginTop: '2rem', marginBottom: '1rem', fontFamily: 'Cinzel', color: 'var(--primary-color)' }}>Payment Method</h4>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Card Number</label>
              <input {...register('cardNumber')} placeholder="0000 0000 0000 0000" />
              <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.cardNumber?.message}</span>
            </div>

            <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group flex-1" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label>Valid Thru</label>
                <input {...register('expiry')} placeholder="MM/YY" />
                <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.expiry?.message}</span>
              </div>
              <div className="form-group flex-1" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label>CVV</label>
                <input type="password" {...register('cvv')} placeholder="***" />
                <span className="error-state" style={{ padding: 0, textAlign: 'left', fontSize: '0.8rem' }}>{errors.cvv?.message}</span>
              </div>
            </div>

            <button type="submit" className="btn-primary submit-btn" style={{ marginTop: '1.5rem', padding: '1.25rem' }}>
              Pay {formatPrice(total)}
            </button>
          </form>
        </div>

        <div className="checkout-summary" style={{ flex: '1 1 30%', position: 'sticky', top: '100px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Order Details</h3>
          <div className="summary-items" style={{ marginBottom: '2rem' }}>
            {cartItems.map(item => (
              <div key={item.id} className="summary-item" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', opacity: 0.8 }}>
                <span className="summary-item-title">{item.quantity}x {item.title}</span>
                <span className="summary-item-price">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="summary-row border-top" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', opacity: 0.8 }}>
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
          <div className="summary-row summary-total">
            <span>Grand Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
