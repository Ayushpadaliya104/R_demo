import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0
  });

  useEffect(() => {
    // Calculate stats from localStorage
    const products = JSON.parse(localStorage.getItem('easycart_admin_products') || '[]');
    const users = JSON.parse(localStorage.getItem('easycart_users') || '[]');
    const orders = JSON.parse(localStorage.getItem('easycart_orders') || '[]');

    // Calculate total revenue and order status counts
    let totalRevenue = 0;
    let pendingCount = 0;
    let shippedCount = 0;
    let deliveredCount = 0;

    orders.forEach(order => {
      totalRevenue += order.total || order.subtotal || 0;
      
      const status = order.status?.toLowerCase() || 'pending';
      if (status === 'pending') pendingCount++;
      else if (status === 'shipped') shippedCount++;
      else if (status === 'delivered') deliveredCount++;
    });

    setStats({
      totalProducts: products.length > 0 ? products.length : 12,
      totalUsers: users.length + 1, // +1 for admin
      totalOrders: orders.length,
      totalRevenue: totalRevenue.toFixed(0), // No decimals for rupees
      pendingOrders: pendingCount,
      shippedOrders: shippedCount,
      deliveredOrders: deliveredCount
    });
  }, []);

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div className="admin-header">
          <h1>Dashboard</h1>
          <p>Welcome to EasyCart Admin Panel</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#3498db' }}>
              📦
            </div>
            <div className="stat-content">
              <h3>{stats.totalProducts}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#2ecc71' }}>
              👥
            </div>
            <div className="stat-content">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#e74c3c' }}>
              📊
            </div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: '#f39c12' }}>
              💰
            </div>
            <div className="stat-content">
              <h3>₹{stats.totalRevenue}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="dashboard-overview">
          <div className="overview-card">
            <h2>Order Summary</h2>
            <ul className="activity-list">
              <li>📊 Total Orders: <strong>{stats.totalOrders}</strong></li>
              <li>⏳ Pending: <strong>{stats.pendingOrders}</strong></li>
              <li>📤 Shipped: <strong>{stats.shippedOrders}</strong></li>
              <li>✅ Delivered: <strong>{stats.deliveredOrders}</strong></li>
            </ul>
          </div>

          <div className="overview-card">
            <h2>System Status</h2>
            <ul className="activity-list">
              <li>✓ Product management system active</li>
              <li>✓ Category management system active</li>
              <li>✓ Order tracking system active</li>
              <li>✓ User management system active</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
