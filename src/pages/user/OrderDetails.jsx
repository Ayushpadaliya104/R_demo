import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/userPages.css';

export default function OrderDetails() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('easycart_orders') || '[]');
    const foundOrder = allOrders.find(o => o.id === parseInt(orderId));
    
    if (foundOrder && foundOrder.userId === user?.id) {
      setOrder(foundOrder);
    } else if (foundOrder) {
      // User trying to view someone else's order
      navigate('/orders');
    }
    
    setLoading(false);
  }, [orderId, user?.id, navigate]);

  if (loading) {
    return (
      <div className="user-page">
        <p>Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="user-page">
        <h1>Order Not Found</h1>
        <p>The order you're looking for doesn't exist.</p>
        <Link to="/orders" className="btn btn-primary">Back to Orders</Link>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending':
        return '#ffc107';
      case 'Confirmed':
        return '#17a2b8';
      case 'Delivered':
        return '#28a745';
      case 'Shipped':
        return '#0066cc';
      default:
        return '#6c757d';
    }
  };

  return (
    <div className="user-page">
      <div className="order-details-header">
        <div>
          <h1>Order Details</h1>
          <p className="order-id-display">Order ID: {order.id}</p>
        </div>
        <div className="order-status-large">
          <div 
            className="status-badge-large"
            style={{ backgroundColor: getStatusColor(order.status) }}
          >
            {order.status}
          </div>
        </div>
      </div>

      <div className="order-details-container">
        <div className="details-section">
          <h2>Order Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Order Date:</label>
              <p>{new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString()}</p>
            </div>
            <div className="info-item">
              <label>Order Status:</label>
              <p>{order.status}</p>
            </div>
          </div>
        </div>

        <div className="details-section">
          <h2>Shipping Information</h2>
          <div className="shipping-info">
            <p><strong>Name:</strong> {order.userName}</p>
            <p><strong>Email:</strong> {order.userEmail}</p>
            <p><strong>Phone:</strong> {order.shippingAddress.phone}</p>
            <p><strong>Address:</strong> {order.shippingAddress.address}</p>
            <p><strong>City:</strong> {order.shippingAddress.city}</p>
            <p><strong>Postal Code:</strong> {order.shippingAddress.postalCode}</p>
          </div>
        </div>

        <div className="details-section">
          <h2>Order Items</h2>
          <table className="items-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map(item => (
                <tr key={item.id}>
                  <td>
                    <div className="item-with-image">
                      {item.image && (
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="item-thumbnail"
                        />
                      )}
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td>₹{item.price}</td>
                  <td>{item.quantity}</td>
                  <td>₹{(item.price * item.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="details-section">
          <div className="order-summary-box">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%):</span>
              <span>₹{(order.tax).toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>₹{(order.shipping).toFixed(2)}</span>
            </div>
            <div className="summary-row summary-row-total">
              <span>Total:</span>
              <span>₹{(order.total).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="details-actions">
          <Link to="/orders" className="btn btn-secondary">
            Back to Orders
          </Link>
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
