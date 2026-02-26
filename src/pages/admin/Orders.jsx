import { useState, useEffect, useMemo } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin.css';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('easycart_orders') || '[]');
    setOrders(allOrders.reverse());
  }, []);

  // Filter orders by search term
  const filteredOrders = useMemo(() => {
    return orders.filter(order =>
      order.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.userName && order.userName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.userEmail && order.userEmail.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.status && order.status.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [orders, searchTerm]);

  const handleStatusChange = (orderId, newStatus) => {
    const updated = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updated);
    localStorage.setItem('easycart_orders', JSON.stringify(updated));
    
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const handleDeleteOrder = (orderId) => {
    if (window.confirm('Delete this order?')) {
      const updated = orders.filter(o => o.id !== orderId);
      setOrders(updated);
      localStorage.setItem('easycart_orders', JSON.stringify(updated));
      setShowDetails(false);
      setSelectedOrder(null);
    }
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowDetails(true);
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Orders Management</h1>

        {!showDetails ? (
          <div className="admin-table-section">
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="🔍 Search by Order ID, Customer Name, Email, or Status..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '14px',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
            </div>

            <h2>All Orders ({filteredOrders.length})</h2>
            {filteredOrders.length === 0 ? (
              <p className="no-data">No orders found</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td className="order-id-cell">#{order.id}</td>
                      <td>{order.userName}</td>
                      <td className="email-cell">{order.userEmail}</td>
                      <td>{order.items.length}</td>
                      <td className="amount">₹{order.total.toFixed(2)}</td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className="status-select"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn btn-small btn-secondary"
                          onClick={() => viewOrderDetails(order)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : selectedOrder && (
          <div className="order-details-admin">
            <button 
              className="btn btn-secondary"
              onClick={() => setShowDetails(false)}
            >
              ← Back to Orders
            </button>

            <div className="details-panel">
              <h2>Order Details - #{selectedOrder.id}</h2>

              <div className="details-grid">
                <div className="details-card">
                  <h3>Customer Information</h3>
                  <p><strong>Name:</strong> {selectedOrder.userName}</p>
                  <p><strong>Email:</strong> {selectedOrder.userEmail}</p>
                  <p><strong>Phone:</strong> {selectedOrder.shippingAddress.phone}</p>
                </div>

                <div className="details-card">
                  <h3>Shipping Address</h3>
                  <p>{selectedOrder.shippingAddress.address}</p>
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}</p>
                </div>

                <div className="details-card">
                  <h3>Order Status</h3>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                    className="status-select status-select-large"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>

                <div className="details-card">
                  <h3>Order Date</h3>
                  <p>{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                  <p>{new Date(selectedOrder.createdAt).toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="details-card full-width">
                <h3>Order Items</h3>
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
                    {selectedOrder.items.map(item => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>₹{item.price}</td>
                        <td>{item.quantity}</td>
                        <td>₹{(item.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="details-card full-width">
                <h3>Order Summary</h3>
                <div className="summary-breakdown">
                  <div className="breakdown-row">
                    <span>Subtotal:</span>
                    <span>₹{selectedOrder.subtotal}</span>
                  </div>
                  <div className="breakdown-row">
                    <span>Tax (8%):</span>
                    <span>₹{(selectedOrder.tax).toFixed(2)}</span>
                  </div>
                  <div className="breakdown-row">
                    <span>Shipping:</span>
                    <span>₹{(selectedOrder.shipping).toFixed(2)}</span>
                  </div>
                  <div className="breakdown-row total">
                    <span>Total:</span>
                    <span>₹{(selectedOrder.total).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="details-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowDetails(false)}
                >
                  Back
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDeleteOrder(selectedOrder.id)}
                >
                  Delete Order
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
