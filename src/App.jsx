import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// User Pages
import Home from './pages/user/Home';
import About from './pages/user/About';
import Products from './pages/user/Products';
import ProductDetails from './pages/user/ProductDetails';
import Cart from './pages/user/Cart';
import Wishlist from './pages/user/Wishlist';
import Profile from './pages/user/Profile';
import Contact from './pages/user/Contact';
import Checkout from './pages/user/Checkout';
import MyOrders from './pages/user/MyOrders';
import OrderDetails from './pages/user/OrderDetails';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminCategories from './pages/admin/Categories';
import AdminProducts from './pages/admin/Products';
import AddProduct from './pages/admin/AddProduct';
import AddCategory from './pages/admin/AddCategory';
import AdminUsers from './pages/admin/Users';
import AdminQueries from './pages/admin/Queries';
import AdminOrders from './pages/admin/Orders';
import AdminProfile from './pages/admin/Profile';

import './styles/app.css';
import './styles/auth.css';
import './styles/navbar.css';
import './styles/productCard.css';
import './styles/home.css';
import './styles/cart.css';
import './styles/userPages.css';
import './styles/admin.css';
import './styles/adminSidebar.css';
import './styles/footer.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <div className="app">
              <Navbar />
              <main className="main-content">
                <Routes>
                  {/* Auth Routes */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* User Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  
                  {/* Protected User Routes */}
                  <Route
                    path="/cart"
                    element={
                      <PrivateRoute>
                        <Cart />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/wishlist"
                    element={
                      <PrivateRoute>
                        <Wishlist />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <PrivateRoute>
                        <Profile />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/checkout"
                    element={
                      <PrivateRoute>
                        <Checkout />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/orders"
                    element={
                      <PrivateRoute>
                        <MyOrders />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/orders/:orderId"
                    element={
                      <PrivateRoute>
                        <OrderDetails />
                      </PrivateRoute>
                    }
                  />

                  {/* Admin Routes */}
                  <Route
                    path="/admin"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <Navigate to="/admin/dashboard" replace />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/dashboard"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminDashboard />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/products"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminProducts />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/products/add"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AddProduct />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/categories"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminCategories />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/categories/add"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AddCategory />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/users"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminUsers />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/queries"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminQueries />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/orders"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminOrders />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="/admin/profile"
                    element={
                      <PrivateRoute requireAdmin={true}>
                        <AdminProfile />
                      </PrivateRoute>
                    }
                  />

                  {/* Catch all */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
