import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const { getCartCount } = useCart();
  const { getWishlistCount } = useWishlist();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🛒 EasyCart
        </Link>
        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              {user?.role !== 'admin' ? (
                <>
                  <Link to="/" className="nav-link">Home</Link>
                  <Link to="/about" className="nav-link">About</Link>
                  <Link to="/products" className="nav-link">Products</Link>
                  <Link to="/contact" className="nav-link">Contact</Link>
                </>
              ) : (
                <Link to="/admin" className="nav-link" style={{ color: '#ff6b6b' }}>
                  Admin Dashboard
                </Link>
              )}
              {user?.role !== 'admin' && (
                <>
                  <Link to="/orders" className="nav-link">
                    📦 My Orders
                  </Link>
                  <Link to="/wishlist" className="nav-link">
                    ❤️ Wishlist ({getWishlistCount()})
                  </Link>
                  <Link to="/cart" className="nav-link cart-link">
                    🛒 Cart ({getCartCount()})
                  </Link>
                </>
              )}
              <div className="user-menu">
                <span className="user-name">{user?.name}</span>
                <Link to="/profile" className="nav-link profile-link">
                  Profile
                </Link>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/products" className="nav-link">Products</Link>
              <Link to="/login" className="nav-link login-link">
                Login
              </Link>
              <Link to="/register" className="nav-link register-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
