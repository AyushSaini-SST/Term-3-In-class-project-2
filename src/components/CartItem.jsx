import { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { formatPrice } from '../utils/helpers';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [inputValue, setInputValue] = useState(item.quantity);

  useEffect(() => {
    setInputValue(item.quantity);
  }, [item.quantity]);

  const handleInputChange = (e) => {
    let rawValue = e.target.value;
    
    if (rawValue === '') {
      setInputValue('');
      return;
    }

    let val = parseInt(rawValue, 10);
    if (isNaN(val)) return;

    if (val > 99) {
      val = 99;
      rawValue = '99';
    } else if (val < 1) {
      val = 1;
      rawValue = '1';
    }

    setInputValue(rawValue.toString());
    updateQuantity(item.id, val);
  };

  const handleInputBlur = () => {
    let val = parseInt(inputValue, 10);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 99) val = 99;
    setInputValue(val);
    updateQuantity(item.id, val);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="cart-item-details" style={{ flex: 1 }}>
        <h4 style={{ marginBottom: '0.5rem' }}>{item.title}</h4>
        <div className="cart-item-price">{formatPrice(item.price)}</div>
      </div>
      <div className="cart-item-actions" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
        <div className="quantity-controls">
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
            <FiMinus />
          </button>
          <input 
            type="number"
            className="quantity-input"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
          />
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= 99}>
            <FiPlus />
          </button>
        </div>
        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
          <FiTrash2 size={16} /> 
          <span>Remove</span>
        </button>
      </div>
      <div className="cart-item-total">
        {formatPrice(item.price * item.quantity)}
      </div>
    </div>
  );
};

export default CartItem;
