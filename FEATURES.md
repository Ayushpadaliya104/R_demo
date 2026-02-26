# EasyCart - Complete Feature Documentation

## 📋 Table of Contents
1. [Authentication System](#authentication-system)
2. [User Features](#user-features)
3. [Admin Features](#admin-features)
4. [Technical Architecture](#technical-architecture)
5. [Data Models](#data-models)
6. [API Reference (Context)](#api-reference)

---

## 🔐 Authentication System

### Features
- **User Registration**
  - Email and password validation
  - Name field
  - Minimum 6-character password requirement
  - Duplicate email prevention
  - Automatic login after registration

- **User Login**
  - Email-based authentication
  - Password verification
  - Demo credentials button
  - Remember me (via localStorage)
  - Redirect to dashboard on success

- **Admin Access**
  - Hardcoded admin account
  - Role-based authorization
  - Admin dashboard access control
  - Protected admin routes

### Demo Accounts

**User Account:**
```
Email: user@example.com
Password: password123
Role: User
```

**Admin Account:**
```
Email: admin@easycart.com
Password: admin123
Role: Admin
```

### Authentication Flow
```
1. User visits /login
2. Enters credentials
3. Verified against localStorage
4. Session token created
5. Redirected to homepage
6. User stays logged in on refresh
7. Logout clears session
```

---

## 🛍️ User Features

### Home Page (`/`)
**Components:**
- Hero banner with CTA
- 4 Feature cards (Free Shipping, Quality Products, etc.)
- Featured products section (6 products)
- Newsletter subscription form
- Footer with links

**Functionality:**
- Display featured products
- Newsletter email input (demo)
- Navigate to product details
- Add to cart from featured section

### About Page (`/about`)
**Components:**
- Hero section with page title
- About company section
- Mission statement
- Vision section
- 8 reasons "Why Choose Us"
- Contact information
- 4 statistics cards

**Information Displayed:**
- Company history
- Mission and vision
- Business values
- Contact details
- Company statistics

### Products Page (`/products`)
**Features:**
- Display all products in grid
- Search functionality (by product name)
- Category filtering
- Sort options:
  - By name (A-Z)
  - By price (low to high / high to low)
  - By rating (best rated first)
- Product count display
- Empty state handling

**Sidebar Filters:**
- Search input
- Category buttons
- Sort dropdown
- Active state indicators

### Product Details Page (`/product/:id`)
**Displays:**
- Product image
- Product name
- Category badge
- Rating and reviews count
- Price
- Full description
- Availability status
- Shipping information
- Returns policy
- Warranty details

**Actions:**
- Add to cart button
- Add to wishlist button (toggle)
- View related products (4 from same category)
- Links to related products

### Shopping Cart (`/cart`)
**Features:**
- Table showing all cart items
- Product name, price, image
- Quantity controls (+/- buttons)
- Remove button for each item
- Real-time total calculation
- Subtotal display
- Tax calculation (8% of subtotal)
- Grand total display
- Clear cart button
- Continue shopping button
- Empty cart message

**Calculations:**
```
Subtotal = Sum of (Price × Quantity)
Tax = Subtotal × 0.08
Total = Subtotal + Tax
```

### Wishlist (`/wishlist`)
**Features:**
- Grid of wishlist items
- Product image, name, category
- Product description
- Price
- "View Details" link
- "Add to Cart" button
- Remove from wishlist button
- Empty wishlist message

**Functionality:**
- Toggle wishlist status
- Add items to cart from wishlist
- Remove items from wishlist
- Persistent storage

### User Profile (`/profile`)
**Displays:**
- Profile avatar (initial based on name)
- User name
- Email address
- Role badge (User)
- Member since date
- Account settings section (disabled buttons)
- Security section (2FA option)

---

## 👨‍💼 Admin Features

### Admin Dashboard (`/admin/dashboard`)
**Statistics Cards:**
- Total Products count
- Total Users count (including admin)
- Total Orders (from cart data)
- Revenue (calculated from cart totals)

**Sections:**
- Quick stats with KPIs
- Recent activity log
- Order overview

**Data Sources:**
- Products from localStorage
- Users from localStorage
- Cart data for revenue

### Category Management (`/admin/categories`)
**CRUD Operations:**

**Create:**
- Form with Name and Description fields
- Add button to save
- Validation for required fields

**Read:**
- Table showing all categories
- Columns: ID, Name, Description
- Total categories count

**Update:**
- Edit button on each row
- Form populates with current data
- Save changes button
- Cancel button

**Delete:**
- Delete button on each row
- Confirmation prompt
- Remove from localStorage

**Default Categories:**
- Electronics
- Accessories
- Audio

### Product Management (`/admin/products`)
**CRUD Operations:**

**Create:**
- Form with fields:
  - Name (text input)
  - Price (number input)
  - Category (dropdown)
  - Description (textarea)
- Add product button
- Auto-generates unique ID
- Stored in localStorage

**Read:**
- Table showing all products
- Columns: ID, Name, Category, Price, Description
- Shows product count
- Default + admin-created products

**Update:**
- Edit button on each row
- Pre-fills form with current data
- Save changes button
- Updated in localStorage

**Delete:**
- Delete button on each row
- Confirmation prompt
- Remove from system

**Features:**
- Category dropdown with 3 options
- Price formatting
- Automatic ID generation
- Data validation

### User Management (`/admin/users`)
**Displays:**
- Table of all registered users
- Columns:
  - User ID
  - Full Name
  - Email Address
  - Role (badge style)
  - Join Date (formatted)

**Statistics:**
- Total users count
- Total admins count
- Total regular users count
- User growth info

### Contact Queries Management (`/admin/queries`)
**CRUD Operations:**

**Create:**
- Form to add new query
- Fields:
  - Sender Name
  - Email Address
  - Subject
  - Message (textarea)
- Add query button
- Auto-timestamp

**Read:**
- Table showing all queries
- Columns: Name, Email, Subject, Message (preview), Status, Date
- Message preview (first 30 characters)
- Total queries count

**Update:**
- Mark status as viewed
- Edit query details

**Delete:**
- Delete button on each row
- Remove query from system

**Features:**
- Auto-timestamp for each query
- "Pending" status badge
- Message truncation in table
- Full message on click

### Admin Profile (`/admin/profile`)
**Displays:**
- Admin avatar
- Admin name
- Email address
- Role designation
- Permissions list:
  - Manage Products
  - Manage Categories
  - Manage Users
  - Manage Queries
  - View Reports
  - Manage Settings

**Settings Section:**
- Edit profile button
- Change password button
- Activity log button (disabled)

---

## 🏗️ Technical Architecture

### Context API Structure

#### AuthContext
```javascript
// Provider props
- user: {id, name, email, role, joinDate}
- isAuthenticated: boolean
- isAdmin: boolean

// Methods
- register(name, email, password)
- login(email, password)
- logout()

// Custom Hook
- useAuth()
```

#### CartContext
```javascript
// State
- cart: [{id, name, price, quantity, image, ...}]

// Methods
- addToCart(product)
- removeFromCart(productId)
- increaseQuantity(productId)
- decreaseQuantity(productId)
- calculateTotal()
- getCartCount()
- clearCart()

// Custom Hook
- useCart()
```

#### WishlistContext
```javascript
// State
- wishlist: [{id, name, price, ...}]

// Methods
- addToWishlist(product)
- removeFromWishlist(productId)
- isInWishlist(productId)
- getWishlistCount()

// Custom Hook
- useWishlist()
```

### Routing Structure
```
/ (Home - Public)
├── /login (Public)
├── /register (Public)
├── /about (Public)
├── /products (Protected - User)
├── /product/:id (Protected - User)
├── /cart (Protected - User)
├── /wishlist (Protected - User)
├── /profile (Protected - User)
└── /admin/* (Protected - Admin)
    ├── /admin/dashboard
    ├── /admin/categories
    ├── /admin/products
    ├── /admin/users
    ├── /admin/queries
    └── /admin/profile
```

### Component Hierarchy
```
App
├── Navbar
├── Routes
│   ├── Auth Routes
│   │   ├── Login
│   │   └── Register
│   ├── User Routes
│   │   ├── Home
│   │   ├── About
│   │   ├── Products
│   │   ├── ProductDetails
│   │   ├── Cart
│   │   ├── Wishlist
│   │   └── Profile
│   └── Admin Routes
│       ├── Dashboard
│       ├── AdminSidebar
│       ├── Categories
│       ├── Products
│       ├── Users
│       ├── Queries
│       └── Profile
├── Footer
└── ProductCard (Reused)
```

---

## 📊 Data Models

### User Model
```javascript
{
  id: string (uuid),
  name: string,
  email: string,
  password: string, // Stored as-is (demo only)
  role: 'user' | 'admin',
  joinDate: Date,
  createdAt: timestamp
}
```

### Product Model
```javascript
{
  id: string | number,
  name: string,
  price: number,
  category: string,
  description: string,
  image: string (url),
  rating: number (1-5),
  reviews: number,
  availability: boolean,
  shipping: string,
  returns: string,
  warranty: string
}
```

### Cart Item Model
```javascript
{
  id: string,
  name: string,
  price: number,
  quantity: number,
  image: string,
  category: string,
  description: string
}
```

### Category Model
```javascript
{
  id: string | number,
  name: string,
  description: string
}
```

### Query Model
```javascript
{
  id: string,
  name: string,
  email: string,
  subject: string,
  message: string,
  status: 'pending' | 'resolved',
  createdAt: timestamp
}
```

---

## 🔌 API Reference (Context Hooks)

### useAuth Hook
```javascript
const {
  user,              // Current user object or null
  isAuthenticated,   // Boolean - user logged in?
  isAdmin,           // Boolean - is admin?
  login,             // Function(email, password) -> Promise
  register,          // Function(name, email, password) -> Promise
  logout             // Function() -> void
} = useAuth();
```

**Example Usage:**
```javascript
const { login, isAuthenticated, user } = useAuth();

const handleLogin = async () => {
  const result = await login('user@example.com', 'password');
  if (result.success) {
    navigate('/');
  }
};
```

### useCart Hook
```javascript
const {
  cart,              // Array of cart items
  addToCart,         // Function(product) -> void
  removeFromCart,    // Function(productId) -> void
  increaseQuantity,  // Function(productId) -> void
  decreaseQuantity,  // Function(productId) -> void
  calculateTotal,    // Function() -> number
  getCartCount,      // Function() -> number
  clearCart          // Function() -> void
} = useCart();
```

**Example Usage:**
```javascript
const { addToCart, calculateTotal } = useCart();

const handleAddToCart = (product) => {
  addToCart(product);
  alert('Added to cart!');
};

const total = calculateTotal();
```

### useWishlist Hook
```javascript
const {
  wishlist,          // Array of wishlist items
  addToWishlist,     // Function(product) -> void
  removeFromWishlist,// Function(productId) -> void
  isInWishlist,      // Function(productId) -> boolean
  getWishlistCount   // Function() -> number
} = useWishlist();
```

**Example Usage:**
```javascript
const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

const toggleWishlist = (product) => {
  if (isInWishlist(product.id)) {
    removeFromWishlist(product.id);
  } else {
    addToWishlist(product);
  }
};
```

---

## 📱 Responsive Design

### Breakpoints
```css
Desktop:   1200px and above
Tablet:    768px - 1024px
Mobile:    Below 768px
```

### Responsive Elements
- **Grid Layouts**: Auto-fit with min/max widths
- **Flexbox**: Column wrap on smaller screens
- **Navigation**: Mobile hamburger menu (future)
- **Tables**: Horizontal scroll on mobile
- **Images**: Max-width 100% for scaling
- **Typography**: Font sizes scale appropriately

---

## 🎨 Styling System

### CSS Files
- `index.css` - Global styles and variables
- `app.css` - App layout and buttons
- `auth.css` - Auth forms styling
- `navbar.css` - Navigation bar
- `footer.css` - Footer
- `productCard.css` - Product cards
- `home.css` - Home page sections
- `cart.css` - Cart layout
- `userPages.css` - All user pages
- `admin.css` - Admin panel
- `adminSidebar.css` - Admin sidebar

### Color Scheme
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Success: `#27ae60` (Green)
- Danger: `#e74c3c` (Red)
- Dark: `#2c3e50` (Dark Gray)
- Light: `#ecf0f1` (Light Gray)

---

## 💾 LocalStorage Keys Reference

| Key | Data Type | Purpose |
|-----|-----------|---------|
| `easycart_user` | Object | Current logged-in user |
| `easycart_users` | Array | All registered users |
| `easycart_cart` | Array | Shopping cart items |
| `easycart_wishlist` | Array | Wishlist items |
| `easycart_categories` | Array | Product categories |
| `easycart_admin_products` | Array | Admin-created products |
| `easycart_queries` | Array | Contact queries |

---

## 🚀 Performance Optimization

### Implemented
- ✅ Lazy loading of routes
- ✅ Memoization for filtering
- ✅ Efficient re-renders with Context
- ✅ CSS minification
- ✅ Asset optimization in build

### Future Improvements
- Code splitting
- Image optimization
- Virtual scrolling for long lists
- Service workers (PWA)
- Caching strategies

---

## 🔒 Security Considerations

⚠️ **Development Only - NOT Production Ready**

### Current Limitations
- Passwords stored in localStorage (plain text)
- No HTTPS
- No authentication tokens
- Client-side validation only
- No backend security

### Production Requirements
- Backend API with authentication
- Password hashing (bcrypt)
- JWT tokens
- HTTPS encryption
- CORS policies
- Rate limiting
- Input sanitization
- CSRF protection

---

## 🧪 Testing Scenarios

### User Journey
1. Register new account
2. Browse products
3. Search and filter products
4. View product details
5. Add to cart
6. Add to wishlist
7. Adjust quantities
8. View order summary
9. Logout
10. Login with different account

### Admin Journey
1. Login as admin
2. View dashboard stats
3. Add new category
4. Create new product
5. Edit existing product
6. Delete product
7. View registered users
8. Manage contact queries
9. View profile
10. Logout

---

## 📚 File Listing

### Total Files: 40+

**Context Files:** 3
**Component Files:** 5
**Page Files:** 14 (2 auth + 7 user + 6 admin)
**Data Files:** 2
**Style Files:** 10
**Config Files:** 3
**Documentation:** 4

---

**End of Documentation**

For more information, see the individual file comments and README.md.
