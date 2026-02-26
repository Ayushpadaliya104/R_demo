import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/productCard.css';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const [message, setMessage] = useState('');
  const [msgType, setMsgType] = useState('');

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      setMsgType('error');
      setMessage('Please login first');
      setTimeout(() => setMessage(''), 2000);
      return;
    }
    addToCart(product);
    setMsgType('success');
    setMessage('Product added to cart successfully');
    setTimeout(() => setMessage(''), 2000);
  };

  const handleWishlist = () => {
    if (!isAuthenticated) {
      setMsgType('error');
      setMessage('Please login first');
      setTimeout(() => setMessage(''), 2000);
      return;
    }
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      setMsgType('success');
      setMessage('Product removed from wishlist');
    } else {
      addToWishlist(product);
      setMsgType('success');
      setMessage('Product added to wishlist successfully');
    }
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button
          className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
          onClick={handleWishlist}
        >
          ❤️
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-rating">
          <span className="rating">⭐ {product.rating}</span>
          <span className="reviews">({product.reviews} reviews)</span>
        </div>
        <div className="product-footer">
          <span className="product-price">₹{product.price}</span>
          <div className="product-actions">
            <Link to={`/product/${product.id}`} className="btn btn-info">
              View Details
            </Link>
            <button
              className="btn btn-primary"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
          {message && (
            <div style={{ marginTop: '8px' }}>
              <span className={msgType === 'error' ? 'error-message' : 'success-message'}>{message}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
