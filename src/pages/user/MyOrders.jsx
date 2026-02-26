import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import '../../styles/userPages.css';

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('easycart_orders') || '[]');
    const userOrders = allOrders.filter(order => order.userId === user?.id);
    setOrders(userOrders.reverse());
  }, [user?.id]);

  // Filter orders by search term (order ID or status)
  const filteredOrders = useMemo(() => {
    return orders.filter(order =>
      order.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [orders, searchTerm]);

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Pending':
        return 'badge-pending';
      case 'Confirmed':
        return 'badge-confirmed';
      case 'Delivered':
        return 'badge-delivered';
      case 'Shipped':
        return 'badge-shipped';
      default:
        return 'badge-pending';
    }
  };

  if (orders.length === 0) {
    return (
      <div className="user-page">
        <h1>My Orders</h1>
        <div className="empty-state">
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-page">
      <h1>My Orders</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="🔍 Search by Order ID or Status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '10px',
            fontSize: '14px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>

      <div className="orders-list">
        {filteredOrders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-card-header">
              <div className="order-info">
                <h3>Order #{order.id}</h3>
                <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="order-card-body">
              <div className="order-items-preview">
                <span className="items-count">{order.items.length} item(s)</span>
                <div className="items-list">
                  {order.items.map(item => (
                    <span key={item.id} className="item-tag">
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="order-totals">
                <div className="total-info">
                  <span>Total:</span>
                  <span className="amount">₹{order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="order-card-footer">
              <Link to={`/orders/${order.id}`} className="btn btn-secondary">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
