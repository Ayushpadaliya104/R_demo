# EasyCart - Complete Project Guide

## 🎯 Project Overview

**EasyCart** is a fully functional React e-commerce application demonstrating:
- Modern React patterns (Hooks, Context API)
- Client-side routing with React Router
- State management with Context API
- LocalStorage for data persistence
- Responsive design with vanilla CSS
- Clean, professional code structure

---

## 📂 Complete Folder Structure

```
easycart/
│
├── public/                           # Static assets
│   └── (future image assets)
│
├── src/
│   │
│   ├── components/                   # Reusable UI components
│   │   ├── Navbar.jsx               # Navigation bar component
│   │   └── ProductCard.jsx          # Product card component
│   │
│   ├── pages/                        # Page components
│   │   ├── Home.jsx                 # Home/products listing page
│   │   └── Cart.jsx                 # Shopping cart page
│   │
│   ├── context/                      # Context API state management
│   │   └── CartContext.jsx          # Global cart context
│   │
│   ├── data/                         # Data files
│   │   └── products.js              # Product data (mock/dummy)
│   │
│   ├── styles/                       # CSS stylesheets
│   │   ├── index.css                # Global styles
│   │   ├── app.css                  # App component styles
│   │   ├── navbar.css               # Navbar styles
│   │   ├── productCard.css          # ProductCard styles
│   │   ├── home.css                 # Home page styles
│   │   └── cart.css                 # Cart page styles
│   │
│   ├── App.jsx                       # Main App component (routing)
│   └── main.jsx                      # React entry point
│
├── index.html                        # HTML template
├── vite.config.js                    # Vite configuration
├── package.json                      # Project dependencies
├── package-lock.json                 # Dependency lock file
├── README.md                         # Project documentation
├── PROJECT_GUIDE.md                  # This file
└── .gitignore                        # Git ignore rules
```

---

## 📄 Complete Source Code

### 1. [src/App.jsx](src/App.jsx) - Main Application Component

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import './styles/app.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <footer className="footer">
            <p>&copy; 2025 EasyCart. All rights reserved.</p>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
```

**Purpose**: 
- Sets up React Router with two routes (Home and Cart)
- Wraps app with CartProvider for global cart state
- Defines main layout structure

---

### 2. [src/main.jsx](src/main.jsx) - React Entry Point

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**Purpose**: 
- Entry point for React application
- Renders App component to DOM

---

### 3. [src/context/CartContext.jsx](src/context/CartContext.jsx) - State Management

```jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add item to cart
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // Increase quantity
  const increaseQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // Calculate total price
  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  // Get cart count
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    calculateTotal,
    getCartCount,
  };

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
```

**Purpose**:
- Global state management for shopping cart
- Methods: add, remove, increase/decrease quantity
- LocalStorage persistence
- Custom hook `useCart` for accessing cart from any component

**Key Methods**:
- `addToCart`: Adds product or increases existing item quantity
- `removeFromCart`: Removes item completely from cart
- `increaseQuantity`: Increments quantity by 1
- `decreaseQuantity`: Decrements quantity (minimum 1)
- `calculateTotal`: Returns cart subtotal
- `getCartCount`: Returns total number of items

---

### 4. [src/data/products.js](src/data/products.js) - Mock Data

```javascript
export const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    image: 'https://via.placeholder.com/300x200?text=Wireless+Headphones'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    description: 'Feature-rich smartwatch with fitness tracking',
    image: 'https://via.placeholder.com/300x200?text=Smart+Watch'
  },
  {
    id: 3,
    name: 'USB-C Cable',
    price: 12.99,
    description: 'Durable USB-C charging cable (2m)',
    image: 'https://via.placeholder.com/300x200?text=USB-C+Cable'
  },
  {
    id: 4,
    name: 'Phone Stand',
    price: 19.99,
    description: 'Adjustable phone stand for desk',
    image: 'https://via.placeholder.com/300x200?text=Phone+Stand'
  },
  {
    id: 5,
    name: 'Portable Charger',
    price: 34.99,
    description: '20000mAh portable power bank',
    image: 'https://via.placeholder.com/300x200?text=Portable+Charger'
  },
  {
    id: 6,
    name: 'Screen Protector',
    price: 9.99,
    description: 'Tempered glass screen protector (Pack of 2)',
    image: 'https://via.placeholder.com/300x200?text=Screen+Protector'
  },
  {
    id: 7,
    name: 'Bluetooth Speaker',
    price: 49.99,
    description: 'Portable Bluetooth speaker with 12-hour battery',
    image: 'https://via.placeholder.com/300x200?text=Bluetooth+Speaker'
  },
  {
    id: 8,
    name: 'Phone Case',
    price: 14.99,
    description: 'Protective phone case (Multiple colors available)',
    image: 'https://via.placeholder.com/300x200?text=Phone+Case'
  }
];
```

**Purpose**: Contains sample product data with 8 items

---

### 5. [src/components/Navbar.jsx](src/components/Navbar.jsx) - Navigation Component

```jsx
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const { getCartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🛒 EasyCart
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart ({getCartCount()})
          </Link>
        </div>
      </div>
    </nav>
  );
}
```

**Purpose**:
- Sticky navigation bar at top of page
- Logo with cart emoji
- Links to Home and Cart pages
- Real-time cart item counter

---

### 6. [src/components/ProductCard.jsx](src/components/ProductCard.jsx) - Product Card Component

```jsx
import { useCart } from '../context/CartContext';
import '../styles/productCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
```

**Purpose**:
- Displays individual product in a card format
- Shows product image, name, description, price
- "Add to Cart" button with click handler

---

### 7. [src/pages/Home.jsx](src/pages/Home.jsx) - Home Page

```jsx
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
```

**Purpose**:
- Main landing page
- Hero section with welcome message
- Grid layout of all products using ProductCard component

---

### 8. [src/pages/Cart.jsx](src/pages/Cart.jsx) - Shopping Cart Page

```jsx
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../styles/cart.css';

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    calculateTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items-section">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="cart-item">
                  <td className="product-name">{item.name}</td>
                  <td className="product-price">${item.price.toFixed(2)}</td>
                  <td className="quantity-control">
                    <button
                      className="btn-qty"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      readOnly
                      className="qty-input"
                    />
                    <button
                      className="btn-qty"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </td>
                  <td className="item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td className="action-cell">
                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${(calculateTotal() * 0.08).toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-row total">
              <span>Total:</span>
              <span>${(calculateTotal() * 1.08).toFixed(2)}</span>
            </div>
            <button className="btn btn-success full-width">
              Proceed to Checkout
            </button>
            <Link to="/" className="btn btn-secondary full-width">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
```

**Purpose**:
- Displays all items in shopping cart
- Table format showing product details
- Quantity controls (increase/decrease)
- Remove button for each item
- Order summary with calculations
- Empty cart state handling

---

### 9. [vite.config.js](vite.config.js) - Vite Configuration

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

**Purpose**:
- Configures Vite build tool
- Enables React plugin
- Sets dev server port and auto-opens browser

---

### 10. [package.json](package.json) - Project Dependencies

```json
{
  "name": "easycart",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0"
  }
}
```

**Key Dependencies**:
- **react** & **react-dom**: Core React library
- **react-router-dom**: Client-side routing
- **vite**: Build tool
- **@vitejs/plugin-react**: Vite React plugin

---

### 11. [index.html](index.html) - HTML Template

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EasyCart - React E-Commerce Store</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Purpose**: HTML entry point with root div for React

---

## 🎨 CSS Files Overview

### [src/styles/index.css](src/styles/index.css) - Global Styles
- Base styles for all elements
- Global font and color settings
- Reset styles

### [src/styles/app.css](src/styles/app.css) - App Layout
- Main app layout (flexbox)
- Button styles (primary, secondary, danger, success)
- Footer styling

### [src/styles/navbar.css](src/styles/navbar.css) - Navigation
- Sticky navbar
- Logo styling
- Navigation links and cart link
- Responsive design

### [src/styles/productCard.css](src/styles/productCard.css) - Product Cards
- Card layout and hover effects
- Product image, name, price styling
- Add to Cart button

### [src/styles/home.css](src/styles/home.css) - Home Page
- Hero section styling
- Products grid layout
- Responsive grid columns

### [src/styles/cart.css](src/styles/cart.css) - Cart Page
- Cart table layout
- Quantity controls
- Order summary card
- Responsive design

---

## 🚀 How to Run

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will automatically open at `http://localhost:5173`

### Step 3: Build for Production
```bash
npm run build
```

This creates optimized files in `dist/` folder

---

## 🔑 Key Features Explained

### 1. **Add to Cart**
- Click "Add to Cart" on any product
- If product already in cart, quantity increases
- Cart count updates in navbar

### 2. **View Cart**
- Click "Cart" link in navbar
- See all items with details in table format
- View order summary on right side

### 3. **Manage Quantities**
- Use + button to increase quantity
- Use − button to decrease quantity (minimum 1)

### 4. **Remove Items**
- Click "Remove" button to delete item from cart

### 5. **Price Calculation**
- Subtotal: Sum of all items (price × quantity)
- Tax: 8% of subtotal
- Total: Subtotal + Tax

### 6. **Data Persistence**
- Cart automatically saved to localStorage
- Persists when browser closes
- Restored on page refresh

---

## 💡 Code Patterns Used

### 1. **Context API for State Management**
```javascript
const { addToCart, cartItems } = useCart();
```

### 2. **React Router for Navigation**
```javascript
<Route path="/cart" element={<Cart />} />
```

### 3. **Map for Rendering Lists**
```javascript
{products.map((product) => (
  <ProductCard key={product.id} product={product} />
))}
```

### 4. **Conditional Rendering**
```javascript
if (cartItems.length === 0) {
  return <EmptyCart />;
}
```

### 5. **LocalStorage for Persistence**
```javascript
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}, [cartItems]);
```

---

## 🎯 Customization Ideas

1. **Add categories filter**
2. **Implement search functionality**
3. **Add product reviews/ratings**
4. **Create user account system**
5. **Integrate payment gateway**
6. **Add wishlist feature**
7. **Implement order history**
8. **Add product comparison**
9. **Create admin dashboard**
10. **Add coupon/discount system**

---

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module 'react-router-dom'"
**Solution**: Run `npm install`

### Issue: Port 5173 already in use
**Solution**: Run `npm run dev -- --port 3000`

### Issue: Cart data not showing after refresh
**Solution**: Check browser's localStorage is not disabled

### Issue: Images not loading
**Solution**: Placeholder images require internet. Replace URLs with local images.

---

## 📚 Learning Outcomes

By studying this project, you'll learn:
- ✅ React Hooks (useState, useContext, useEffect)
- ✅ Context API for state management
- ✅ React Router v6 implementation
- ✅ Component composition
- ✅ CSS Grid and Flexbox
- ✅ LocalStorage API
- ✅ Event handling in React
- ✅ Responsive design patterns

---

## 🎓 Next Steps

1. Add TypeScript for type safety
2. Implement Redux for larger state
3. Add backend API integration
4. Implement user authentication
5. Add product filtering and sorting
6. Implement payment processing
7. Deploy to production

---

**Happy Coding! 🚀**
