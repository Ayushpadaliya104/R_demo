import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../styles/cart.css';

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    calculateTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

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
              {cartItems.map((item) => (
                <tr key={item.id} className="cart-item">
                  <td className="product-name">{item.name}</td>
                  <td className="product-price">${item.price.toFixed(2)}</td>
                  <td className="quantity-control">
                    <button
                      className="btn-qty"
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
                      className="btn-qty"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </td>
                  <td className="item-total">
                    ${(item.price * item.quantity).toFixed(2)}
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
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${(calculateTotal() * 0.08).toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-row total">
              <span>Total:</span>
              <span>${(calculateTotal() * 1.08).toFixed(2)}</span>
            </div>
            <button className="btn btn-success full-width">
              Proceed to Checkout
            </button>
            <Link to="/" className="btn btn-secondary full-width">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
