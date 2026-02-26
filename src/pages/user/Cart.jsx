import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useMemo } from 'react';
import '../../styles/userPages.css';

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    calculateTotal,
    clearCart
  } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter cart items by search term
  const filteredItems = useMemo(() => {
    return cartItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cartItems, searchTerm]);

  if (cartItems.length === 0) {
    return (
      <div className="user-page">
        <div className="empty-cart">
          <h1>Your Cart is Empty</h1>
          <p>Add some products to get started!</p>
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = calculateTotal();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="user-page">
      <h1>Shopping Cart</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="🔍 Search products in cart..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '14px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>

      <div className="cart-layout">
        <div className="cart-items-section">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.id} className="cart-item">
                  <td className="product-name">{item.name}</td>
                  <td className="product-price">₹{item.price}</td>
                  <td className="quantity-control">
                    <button
                      className="qty-btn"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      readOnly
                      className="qty-input"
                    />
                    <button
                      className="qty-btn"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </td>
                  <td className="item-total">
                    ₹{(item.price * item.quantity)}
                  </td>
                  <td className="action-cell">
                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%):</span>
              <span>₹{(tax).toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{(total).toFixed(2)}</span>
            </div>
            <button 
              className="btn btn-success full-width"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
            <Link to="/products" className="btn btn-secondary full-width">
              Continue Shopping
            </Link>
            <button
              className="btn btn-outline full-width"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
