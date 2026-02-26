# EasyCart - Complete Setup & Installation Guide

This guide will walk you through setting up and running the complete EasyCart e-commerce system on your local machine.

## 📋 Prerequisites

Before starting, ensure you have:
- **Node.js** (v14.0 or higher) - [Download here](https://nodejs.org)
- **npm** (v6.0 or higher) - Comes with Node.js
- A text editor or IDE (VS Code recommended)
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Check Your Installation

Open terminal/command prompt and run:
```bash
node --version
npm --version
```

You should see version numbers like `v18.0.0` and `9.0.0`.

---

## 🚀 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd d:\R_p\R_demo
```

or wherever you extracted the project.

### Step 2: Install All Dependencies

This will download and install all required packages listed in package.json:

```bash
npm install
```

**What gets installed:**
- `react@18.2.0` - React library for UI
- `react-dom@18.2.0` - React DOM renderer
- `react-router-dom@6.20.0` - Routing library
- `vite@5.0.0` - Build tool and dev server
- `@vitejs/plugin-react@4.2.0` - React plugin for Vite

⏳ This may take 2-5 minutes. Wait for it to complete.

### Step 3: Start Development Server

```bash
npm run dev
```

Output will look like:
```
VITE v5.0.0  ready in 234 ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### Step 4: Open in Browser

Click the link or manually open your browser and go to:
```
http://localhost:5173/
```

You should see the EasyCart login page! ✅

---

## 🔐 Test Accounts

### User Account (for shopping)

**Option 1: Demo User**
- Email: `user@example.com`
- Password: `password123`

**Option 2: Create Your Own**
- Click "Register" on the login page
- Fill in your details
- Password must be at least 6 characters

### Admin Account (for management)

**Email:** `admin@easycart.com`
- Password: `admin123`

After login, click "Admin Dashboard" in the navbar to access admin panel.

---

## 📝 First Time Setup Checklist

- [ ] Node.js installed and working
- [ ] Navigated to project directory
- [ ] Ran `npm install` successfully
- [ ] Ran `npm run dev` 
- [ ] Application opens at http://localhost:5173
- [ ] Can see login page
- [ ] Successfully logged in with demo credentials
- [ ] Can view products and add to cart
- [ ] Can access admin panel (as admin user)

---

## 🎮 Quick Tour

### As a Regular User

1. **Register/Login** - Create account or use demo credentials
2. **Browse Home** - See featured products and features
3. **View Products** - Search, filter by category, sort by price/rating
4. **Add to Cart** - Click "Add to Cart" on any product
5. **Manage Cart** - Adjust quantities, view total
6. **Wishlist** - Add products to wishlist
7. **View Profile** - See your account information

### As an Admin

1. **Login** - Use admin@easycart.com / admin123
2. **Dashboard** - View statistics and overview
3. **Products** - Create, edit, delete products
4. **Categories** - Manage product categories
5. **Users** - View registered users
6. **Queries** - Manage contact inquiries
7. **Profile** - View admin permissions

---

## 📁 Project Structure Explained

```
easycart/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Navbar.jsx       # Top navigation bar
│   │   ├── Footer.jsx       # Bottom footer
│   │   ├── ProductCard.jsx  # Product display card
│   │   ├── PrivateRoute.jsx # Route protection
│   │   └── AdminSidebar.jsx # Admin nav sidebar
│   │
│   ├── context/             # State management
│   │   ├── AuthContext.jsx  # User authentication
│   │   ├── CartContext.jsx  # Shopping cart
│   │   └── WishlistContext.jsx # Wishlist
│   │
│   ├── pages/               # Page components
│   │   ├── auth/            # Auth pages
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── user/            # User pages
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Wishlist.jsx
│   │   │   ├── About.jsx
│   │   │   └── Profile.jsx
│   │   └── admin/           # Admin pages
│   │       ├── Dashboard.jsx
│   │       ├── Products.jsx
│   │       ├── Categories.jsx
│   │       ├── Users.jsx
│   │       ├── Queries.jsx
│   │       └── Profile.jsx
│   │
│   ├── data/                # Mock data
│   │   ├── products.js      # 12 sample products
│   │   └── categories.js    # 3 categories
│   │
│   ├── styles/              # CSS styling
│   │   ├── index.css        # Global styles
│   │   ├── app.css          # App layout
│   │   ├── auth.css         # Auth pages
│   │   ├── navbar.css       # Navigation
│   │   ├── footer.css       # Footer
│   │   ├── productCard.css  # Product cards
│   │   ├── home.css         # Home page
│   │   ├── cart.css         # Cart page
│   │   ├── userPages.css    # User pages
│   │   ├── admin.css        # Admin panel
│   │   └── adminSidebar.css # Admin sidebar
│   │
│   ├── App.jsx              # Main app routing
│   └── main.jsx             # Entry point
│
├── public/                  # Static files
├── package.json             # Dependencies
├── vite.config.js          # Build config
├── index.html              # HTML template
└── README.md               # Documentation
```

---

## 🛠️ Available Commands

### Development
```bash
npm run dev
```
- Starts dev server with hot reload
- Open http://localhost:5173
- Changes auto-refresh instantly

### Build for Production
```bash
npm run build
```
- Creates optimized production build
- Output in `dist/` folder
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
- Preview the production build locally
- Test before actual deployment

---

## 💾 Data Storage (localStorage)

All data is stored in your browser's localStorage:

| Key | Purpose |
|-----|---------|
| `easycart_user` | Currently logged-in user |
| `easycart_users` | All registered users |
| `easycart_cart` | Shopping cart items |
| `easycart_wishlist` | Wishlist items |
| `easycart_categories` | Product categories |
| `easycart_admin_products` | Admin-created products |
| `easycart_queries` | Contact queries |

**Clear All Data:**
- Open DevTools (F12 → Application → Local Storage)
- Clear the keys or use "Clear All"

---

## 🔐 Security Notes

⚠️ **Important for Development Only**

This is a **demo application** using localStorage for authentication. In production, you would need:

✅ Real backend server
✅ Secure password hashing
✅ JWT or session tokens
✅ HTTPS encryption
✅ Database (MongoDB, PostgreSQL, etc.)

**DO NOT** use localStorage for sensitive data in production!

---

## 🚨 Troubleshooting

### Problem: Port Already in Use
```bash
# Kill process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5173
kill -9 <PID>
```

### Problem: Dependencies Won't Install
```bash
# Clear npm cache
npm cache clean --force

# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Problem: Vite Not Starting
```bash
# Check Node version (must be 14+)
node --version

# Reinstall Vite
npm install vite@latest
```

### Problem: Components Not Showing
1. Check browser console (F12)
2. Verify all CSS imports in App.jsx
3. Clear browser cache
4. Try incognito mode

### Problem: localStorage Not Working
- Check if localStorage is enabled
- Try different browser
- Check "Incognito" mode works differently
- Browser storage may be disabled for security

---

## 📱 Testing on Mobile/Tablet

### Using Same Network
1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig
   ```
   Look for IPv4 Address (usually 192.168.x.x)

2. On mobile device (same WiFi), open:
   ```
   http://YOUR_IP:5173
   ```

### Using Local Tunneling
```bash
npm install -g ngrok
ngrok http 5173
```
Share the generated URL with anyone!

---

## 🚀 Deploying to Production

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Connect GitHub repository
4. Click Deploy
5. Done! ✅

### Deploy to Netlify
1. Build project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag & drop the `dist` folder
4. Done! ✅

### Manual Deployment
1. Build: `npm run build`
2. Upload `dist` folder to any hosting
3. Configure server to route all requests to `index.html`

---

## 📚 Key Features Explained

### Authentication
- Users register with email and password
- Passwords stored (demo only - not secure)
- Admin account hardcoded for demo access
- Auto-login after registration

### Shopping Features
- Add/remove products from cart
- Increase/decrease quantities
- 8% tax calculation
- Real-time total updates
- Cart persists on refresh

### Admin Features
- Create/edit/delete products
- Manage categories
- View registered users
- Manage contact queries
- Dashboard with statistics

### Responsive Design
- Works on desktop (1200px+)
- Works on tablet (768px-1024px)
- Works on mobile (< 768px)
- Adapts to screen size

---

## 💡 Tips & Tricks

### Speed Up Development
- Use VS Code with ES7 React extension
- Enable auto-save in editor
- Use browser DevTools for debugging
- Keep console open for errors

### Testing Workflow
1. Open browser DevTools (F12)
2. Go to "Console" tab to see errors
3. Go to "Application" → "Local Storage" to see data
4. Use mobile device view (Ctrl+Shift+M) for responsive testing

### Sample Actions
- Register with your email
- Add products to cart
- Filter products by category
- Search for products
- Increase/decrease cart quantities
- Add items to wishlist
- View admin dashboard
- Create new products in admin

---

## 📞 Getting Help

### Check Documentation
- Read README.md for full feature list
- Check inline code comments
- Review Context files for state logic

### Debug Steps
1. Open browser console (F12)
2. Look for error messages
3. Check localStorage values
4. Verify logged-in user exists
5. Clear cache and try again

### Common Issues
- **Can't login**: Check localStorage isn't disabled
- **Cart empty**: Refresh page - data should persist
- **Admin page won't load**: Login as admin@easycart.com
- **Styles not showing**: Check CSS imports in App.jsx

---

## ✅ You're Ready!

You should now have a fully functional e-commerce system running locally. 

**Next Steps:**
1. Explore all features as user and admin
2. Test shopping cart functionality
3. Try product filtering and search
4. Check admin panel operations
5. Customize colors and styling
6. Add your own products

**Happy Coding! 🎉**

---

**For more info:** See README.md and code comments throughout the project.
