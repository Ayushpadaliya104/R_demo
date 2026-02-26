import { useState, useMemo, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import { products } from '../../data/products';
import '../../styles/userPages.css';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');
  const [allProducts, setAllProducts] = useState([]);

  // Load products from localStorage (includes admin-added products)
  useEffect(() => {
    const stored = localStorage.getItem('easycart_admin_products');
    if (stored) {
      setAllProducts(JSON.parse(stored));
    } else {
      setAllProducts(products);
    }
  }, []);

  // Get unique categories from localStorage
  const categories = useMemo(() => {
    const stored = localStorage.getItem('easycart_categories');
    let cats = [];
    if (stored) {
      const categoryData = JSON.parse(stored);
      cats = categoryData.map(c => c.name);
    } else {
      cats = [...new Set(allProducts.map(p => p.category))];
    }
    return ['All', ...cats];
  }, [allProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = allProducts;

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
      default:
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, sortBy, searchTerm, allProducts]);

  return (
    <div className="user-page">
      <section className="products-hero">
        <h1>Our Products</h1>
        <p>Browse our wide collection of electronics and accessories</p>
      </section>

      <section className="products-section">
        <div className="products-sidebar">
          {/* Search */}
          <div className="filter-group">
            <h3>Search</h3>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className="filter-group">
            <h3>Categories</h3>
            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <h3>Sort By</h3>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Product Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        <div className="products-main">
          {filteredProducts.length > 0 ? (
            <>
              <p className="products-count">Showing {filteredProducts.length} products</p>
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="no-products">
              <p>No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
