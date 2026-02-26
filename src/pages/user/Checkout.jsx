import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../../styles/userPages.css';

export default function Checkout() {
  const { cartItems, calculateTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Load delivery details from localStorage
  useEffect(() => {
    const savedDetails = localStorage.getItem(`easycart_user_details_${user?.id}`);
    if (savedDetails) {
      const details = JSON.parse(savedDetails);
      setFormData(prev => ({
        ...prev,
        address: details.address || '',
        city: details.city || '',
        phone: details.phone || '',
        postalCode: details.pincode || ''
      }));
    }
  }, [user?.id]);

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="user-page">
        <div className="empty-cart">
          <h1>Your Cart is Empty</h1>
          <p>Add some products before checkout</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/products')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const subtotal = calculateTotal();
  const tax = subtotal * 0.08;
  const shipping = subtotal > 0 ? 10 : 0;
  const total = subtotal + tax + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!formData.phone || !formData.address || !formData.city || !formData.postalCode || !formData.cardNumber) {
      alert('Please fill all fields');
      return;
    }

    const order = {
      id: Date.now(),
      userId: user?.id || null,
      userName: user?.name || 'Guest',
      userEmail: user?.email || '',
      items: cartItems,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress: {
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode
      },
      createdAt: new Date().toISOString(),
      status: 'Pending'
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('easycart_orders') || '[]');
    orders.push(order);
    localStorage.setItem('easycart_orders', JSON.stringify(orders));

    setOrderPlaced(true);
    clearCart();

    setTimeout(() => {
      navigate(`/orders/${order.id}`);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="user-page">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase. Your order has been received.</p>
          <p className="order-id">Order ID: {Date.now()}</p>
          <p>Redirecting to order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-form-section">
          <h2>Shipping Information</h2>
          <form onSubmit={handlePlaceOrder} className="checkout-form">
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="(123) 456-7890"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Street Address *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Your complete delivery address&#10;(Edit if needed)"
                rows="3"
                required
              />
              {formData.address && (
                <small style={{ color: '#667eea', marginTop: '5px', display: 'block' }}>
                  ✓ Pre-filled from your profile
                </small>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="New York"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="postalCode">Postal Code *</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  placeholder="10001"
                  required
                />
              </div>
            </div>

            <h2>Payment Information</h2>

            <div className="form-group">
              <label htmlFor="cardNumber">Card Number *</label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleInputChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-large">
              Place Order
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-qty">x{item.quantity}</span>
                </div>
                <span className="item-price">₹{(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-breakdown">
            <div className="breakdown-item">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="breakdown-item">
              <span>Tax (8%):</span>
              <span>₹{(tax).toFixed(2)}</span>
            </div>
            <div className="breakdown-item">
              <span>Shipping:</span>
              <span>₹{(shipping).toFixed(2)}</span>
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total:</span>
            <span className="total-amount">₹{(total).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
