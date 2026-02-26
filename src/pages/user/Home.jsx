import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import { products } from '../../data/products';
import '../../styles/userPages.css';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Load products from localStorage (includes admin-added products)
    const stored = localStorage.getItem('easycart_admin_products');
    if (stored) {
      const allProducts = JSON.parse(stored);
      setFeaturedProducts(allProducts.slice(0, 6));
    } else {
      setFeaturedProducts(products.slice(0, 6));
    }
  }, []);

  return (
    <div className="user-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to EasyCart</h1>
          <p>Your ultimate destination for electronics and accessories</p>
          <Link to="/products" className="btn btn-primary btn-large">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-item">
          <span className="feature-icon">🚚</span>
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💳</span>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">↩️</span>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">⭐</span>
          <h3>Quality Guaranteed</h3>
          <p>Premium products only</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all-btn">
          <Link to="/products" className="btn btn-primary">
            View All Products
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Get exclusive deals and updates delivered to your inbox</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button className="btn btn-primary">Subscribe</button>
        </div>
      </section>
    </div>
  );
}
