import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/adminSidebar.css';

export default function AdminSidebar() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-header">
        <h2>🛒 EasyCart Admin</h2>
        <p>v1.0</p>
      </div>

      <nav className="admin-nav">
        <h3>MANAGEMENT</h3>
        <Link to="/admin/dashboard" className="admin-nav-item">
          📊 Dashboard
        </Link>
        <Link to="/admin/categories" className="admin-nav-item">
          📂 Categories
        </Link>
        <Link to="/admin/products" className="admin-nav-item">
          📦 Products
        </Link>
        <Link to="/admin/users" className="admin-nav-item">
          👥 Users
        </Link>
        <Link to="/admin/queries" className="admin-nav-item">
          💬 Contact Queries
        </Link>
        <Link to="/admin/orders" className="admin-nav-item">
          📋 Orders
        </Link>

        <h3 style={{ marginTop: '30px' }}>SETTINGS</h3>
        <Link to="/admin/profile" className="admin-nav-item">
          ⚙️ Profile
        </Link>
        <button className="admin-nav-item logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </nav>

      <div className="admin-footer">
        <p>Logged in as: <strong>{user?.email}</strong></p>
      </div>
    </aside>
  );
}
