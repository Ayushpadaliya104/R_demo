import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import '../../styles/userPages.css';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState('');
  const [msgType, setMsgType] = useState('');

  useEffect(() => {
    // Load product from localStorage (includes admin-added products)
    const stored = localStorage.getItem('easycart_admin_products');
    let allProducts = products;
    if (stored) {
      allProducts = JSON.parse(stored);
    }
    
    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="user-page">
        <div className="error-message" style={{ padding: '50px', textAlign: 'center' }}>
          <h2>Product not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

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

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="user-page">
      <div className="product-details">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <h1>{product.name}</h1>
          <p className="product-category">Category: {product.category}</p>

          <div className="product-rating">
            <span className="rating">⭐ {product.rating}</span>
            <span className="reviews">({product.reviews} customer reviews)</span>
          </div>

          <h2 className="product-price">₹{product.price}</h2>

          <p className="product-description-full">{product.description}</p>

          <div className="product-details-actions">
            <button className="btn btn-primary btn-large" onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
            <button
              className={`btn btn-secondary btn-large ${isInWishlist(product.id) ? 'active' : ''}`}
              onClick={handleWishlist}
            >
              {isInWishlist(product.id) ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
            </button>
          </div>
          {message && (
            <div style={{ marginTop: '12px' }}>
              <span className={msgType === 'error' ? 'error-message' : 'success-message'}>{message}</span>
            </div>
          )}

          <div className="product-details-meta">
            <div className="meta-item">
              <h4>✓ Availability</h4>
              <p>In Stock</p>
            </div>
            <div className="meta-item">
              <h4>🚚 Shipping</h4>
              <p>Free on orders over $50</p>
            </div>
            <div className="meta-item">
              <h4>↩️ Returns</h4>
              <p>30-day return policy</p>
            </div>
            <div className="meta-item">
              <h4>🔒 Warranty</h4>
              <p>1 year manufacturer warranty</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2>Related Products</h2>
          <div className="products-grid">
            {relatedProducts.map(p => (
              <div key={p.id} className="product-card">
                <div className="product-image">
                  <img src={p.image} alt={p.name} />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{p.name}</h3>
                  <p className="product-price">₹{p.price}</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/product/${p.id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
