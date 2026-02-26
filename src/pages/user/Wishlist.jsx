import { useWishlist } from '../../context/WishlistContext';
import { Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import '../../styles/userPages.css';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter wishlist items by search term
  const filteredItems = useMemo(() => {
    return wishlistItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [wishlistItems, searchTerm]);

  if (wishlistItems.length === 0) {
    return (
      <div className="user-page">
        <div className="empty-cart">
          <h1>Your Wishlist is Empty</h1>
          <p>Add your favorite products to your wishlist!</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-page">
      <h1>My Wishlist</h1>
      <p className="wishlist-count">You have {wishlistItems.length} item(s) in your wishlist</p>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="🔍 Search wishlist..."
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

      <div className="wishlist-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="wishlist-item">
            <div className="wishlist-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="wishlist-info">
              <h3>{item.name}</h3>
              <p className="wishlist-category">{item.category}</p>
              <p className="wishlist-description">{item.description}</p>
              <div className="wishlist-price">
                <span>₹{item.price}</span>
              </div>
              <div className="wishlist-actions">
                <Link
                  to={`/product/${item.id}`}
                  className="btn btn-primary"
                >
                  View Details
                </Link>
                <button
                  className="btn btn-danger"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
