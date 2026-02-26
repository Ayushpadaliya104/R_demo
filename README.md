# EasyCart - React E-Commerce Application

A complete, production-ready React e-commerce application built with modern technologies and best practices.

## 🚀 Features

- **Product Listing**: Browse through a collection of products with detailed information
- **Shopping Cart**: Add, remove, and manage products in your cart
- **Quantity Control**: Increase/decrease product quantities
- **Price Calculation**: Real-time cart total and tax calculation
- **LocalStorage Persistence**: Cart data persists across browser sessions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean UI**: Modern, intuitive user interface with smooth animations
- **React Router**: Client-side routing for seamless navigation
- **Context API**: Global state management for cart operations

## 📁 Project Structure

```
easycart/
├── public/                          # Static assets
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation bar with cart counter
│   │   └── ProductCard.jsx         # Individual product card component
│   ├── pages/
│   │   ├── Home.jsx                # Home page with product listing
│   │   └── Cart.jsx                # Shopping cart page
│   ├── context/
│   │   └── CartContext.jsx         # Cart state management with Context API
│   ├── data/
│   │   └── products.js             # Dummy product data
│   ├── styles/
│   │   ├── index.css               # Global styles
│   │   ├── app.css                 # App component styles
│   │   ├── navbar.css              # Navbar styles
│   │   ├── productCard.css         # ProductCard styles
│   │   ├── home.css                # Home page styles
│   │   └── cart.css                # Cart page styles
│   ├── App.jsx                     # Main App component with routing
│   └── main.jsx                    # React entry point
├── index.html                       # HTML template
├── package.json                     # Project dependencies and scripts
└── vite.config.js                  # Vite configuration

```

## 🛠️ Technologies Used

- **React 18**: UI library
- **React Router v6**: Client-side routing
- **Context API**: State management
- **Vite**: Fast build tool and dev server
- **CSS3**: Styling with flexbox and grid
- **LocalStorage API**: Data persistence

## 📦 Installation

### Prerequisites
- Node.js (v14.0 or higher)
- npm or yarn

### Step 1: Clone or Extract the Project
```bash
# Navigate to the project directory
cd easycart
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- react
- react-dom
- react-router-dom
- vite
- @vitejs/plugin-react

## 🎯 Running the Project

### Development Mode
```bash
npm run dev
```

This command:
- Starts the Vite development server
- Opens the application in your default browser at `http://localhost:5173`
- Enables Hot Module Replacement (HMR) for instant updates

### Production Build
```bash
npm run build
```

This command:
- Creates an optimized production build
- Outputs files to the `dist` folder
- Minifies and bundles all assets

### Preview Production Build
```bash
npm run preview
```

This command previews the production build locally before deployment.

## 📋 File Descriptions

### Components

#### Navbar.jsx
Navigation bar component that displays:
- EasyCart logo/branding
- Navigation links (Home, Cart)
- Real-time cart item counter
- Sticky positioning

#### ProductCard.jsx
Reusable product card component displaying:
- Product image
- Product name and description
- Price
- "Add to Cart" button
- Hover effects

### Pages

#### Home.jsx
Home page featuring:
- Hero section with welcome message
- Grid layout of all products
- Product cards with add-to-cart functionality

#### Cart.jsx
Shopping cart page with:
- List of cart items in table format
- Quantity controls (increase/decrease)
- Remove item functionality
- Order summary with subtotal, tax, and total
- Empty cart state handling
- Continue shopping button

### Context

#### CartContext.jsx
Cart state management providing:
- `addToCart`: Add product to cart
- `removeFromCart`: Remove product from cart
- `increaseQuantity`: Increase product quantity
- `decreaseQuantity`: Decrease product quantity
- `calculateTotal`: Get cart total price
- `getCartCount`: Get total items in cart
- LocalStorage persistence

### Data

#### products.js
Contains dummy product data with:
- 8 sample products
- Product ID, name, price, description
- Placeholder images (using via.placeholder.com)

## 🎨 Styling

All styles are written in vanilla CSS with:
- **Flexbox & Grid**: For layouts
- **CSS Variables**: Easy theme customization
- **Media Queries**: Responsive design for mobile devices
- **Transitions & Animations**: Smooth user interactions

## 💾 Data Persistence

The application uses **Browser LocalStorage** to persist cart data:
- Cart items are automatically saved to localStorage
- Data persists across browser sessions
- Cart is restored on page refresh or revisit

## 🔄 How It Works

### User Flow

1. **Browse Products**: User lands on home page with all products
2. **Add to Cart**: Click "Add to Cart" button on any product
3. **View Cart**: Click cart icon in navbar to view cart
4. **Manage Cart**: 
   - Increase/decrease quantities
   - Remove unwanted items
   - View order summary
5. **Checkout**: Ready for checkout integration

### State Management Flow

```
User Action (Add/Remove/Update)
    ↓
CartContext Method Called
    ↓
State Updated
    ↓
localStorage Updated
    ↓
Components Re-render with New Data
```

## 📱 Responsive Breakpoints

The application is optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1024px
- **Mobile**: Below 768px

## 🚀 Deployment

### Deployment Options

1. **Vercel**
```bash
npm install -g vercel
vercel
```

2. **Netlify**
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

3. **GitHub Pages**
```bash
npm run build
# Deploy 'dist' folder
```

## 📝 Customization Guide

### Add New Products
Edit src/data/products.js:
```javascript
{
  id: 9,
  name: 'Your Product',
  price: 99.99,
  description: 'Product description',
  image: 'https://your-image-url.com/image.jpg'
}
```

### Change Colors
Update colors in CSS files:
- Primary color: `#007bff` (appears in app.css, navbar.css, etc.)
- Background: `#f5f5f5`
- Text: `#333`

### Add New Pages
1. Create new page in `src/pages/`
2. Add route in App.jsx:
```javascript
<Route path="/new-page" element={<NewPage />} />
```

## 🐛 Troubleshooting

### Issue: Dependencies not installing
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install`

### Issue: Port 5173 already in use
**Solution**: Vite will automatically use the next available port, or specify port:
```bash
npm run dev -- --port 3000
```

### Issue: Cart data not persisting
**Solution**: Check browser's localStorage is enabled (Settings → Privacy → Cookies and site data)

### Issue: Images not loading
**Solution**: The placeholder images require internet connection. Replace with local images.

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [Context API Guide](https://react.dev/reference/react/useContext)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📞 Support

For issues or questions, please create an issue in the project repository.

---

**Happy Shopping! 🛒**
