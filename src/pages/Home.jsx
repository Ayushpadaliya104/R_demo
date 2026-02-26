import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import '../styles/home.css';

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Welcome to EasyCart</h1>
        <p>Discover amazing products at great prices</p>
      </section>

      <section className="products-section">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
