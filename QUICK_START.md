# 🚀 EasyCart - Quick Start (5 Minutes)

## ⚡ Super Quick Start

### 1. Install & Run (Copy-Paste)

```bash
cd d:\R_p\R_demo
npm install
npm run dev
```

✅ Done! Open http://localhost:5173

---

## 🔐 Login Credentials

### Fastest Way to Test

**User Account:**
```
Email: user@example.com
Password: password123
```

**Admin Account:**
```
Email: admin@easycart.com
Password: admin123
```

Or click **"Login with Demo Credentials"** button on login page.

---

## 🎯 What to Try First

### As a User (5 mins)
1. **Login** → Use demo user account
2. **Home** → See featured products
3. **Products** → Search, filter, sort items
4. **Cart** → Add items, adjust quantities
5. **Wishlist** → Add items to wishlist
6. **Profile** → View account info

### As Admin (5 mins)
1. **Logout** → Go to login page
2. **Login** → Use admin account (admin@easycart.com)
3. **Dashboard** → See stats and overview
4. **Products** → Create a new product
5. **Categories** → Add a new category
6. **Users** → View all registered users
7. **Queries** → Manage contact forms

---

## 📁 Project Overview

```
40+ Files Created:
✅ 3 Context providers (Auth, Cart, Wishlist)
✅ 5 Reusable components
✅ 14 Page components (auth, user, admin)
✅ 2 Data files (12 products, 3 categories)
✅ 10 CSS files (fully styled)
✅ Complete routing system
✅ Protected routes & role-based access
✅ Full localStorage integration
```

---

## 🎨 Key Features

- ✅ User authentication & registration
- ✅ Product listing with search/filter/sort
- ✅ Shopping cart with quantity controls
- ✅ Wishlist management
- ✅ Admin dashboard with CRUD operations
- ✅ Category & product management
- ✅ User & query management
- ✅ Fully responsive design
- ✅ LocalStorage persistence
- ✅ Protected routes

---

## 📋 Available Routes

| Route | Purpose | Access |
|-------|---------|--------|
| `/login` | User login | Public |
| `/register` | User registration | Public |
| `/` | Home page | Public |
| `/about` | About page | Public |
| `/products` | All products | Logged in users |
| `/product/:id` | Product details | Logged in users |
| `/cart` | Shopping cart | Logged in users |
| `/wishlist` | Wishlist | Logged in users |
| `/profile` | User profile | Logged in users |
| `/admin/dashboard` | Admin dashboard | Admin only |
| `/admin/products` | Manage products | Admin only |
| `/admin/categories` | Manage categories | Admin only |
| `/admin/users` | View users | Admin only |
| `/admin/queries` | Manage queries | Admin only |
| `/admin/profile` | Admin profile | Admin only |

---

## 💡 Pro Tips

### Testing
- Register with your email to test user flow
- Use "View Source" (F12) to see localStorage data
- Test on mobile using DevTools (Ctrl+Shift+M)
- Clear storage to reset all data

### Development
- Changes auto-refresh (HMR)
- Check console (F12) for errors
- All data in localStorage (no backend needed)
- Custom CSS - easy to modify colors

### Customization
- Edit colors in CSS files
- Add more products in `src/data/products.js`
- Modify content in any page component
- Add new routes in App.jsx

---

## 📚 Documentation Files

```
README.md          → Full feature documentation
SETUP_GUIDE.md     → Detailed installation & setup
FEATURES.md        → Complete feature reference
QUICK_START.md     → This file (5-minute overview)
```

---

## ✅ Verification Checklist

After running `npm install` and `npm run dev`:

- [ ] Server starts at http://localhost:5173
- [ ] Login page appears
- [ ] Can login with demo credentials
- [ ] Products page displays 12 items
- [ ] Can add items to cart
- [ ] Cart updates correctly
- [ ] Wishlist functionality works
- [ ] Can login as admin
- [ ] Admin dashboard shows stats
- [ ] Can create products as admin
- [ ] localStorage contains data (F12 → Application)

---

## 🆘 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Port 5173 in use | Use different port or restart |
| npm install fails | Clear cache: `npm cache clean --force` |
| Page won't load | Press F5 to refresh or Ctrl+Shift+Delete to clear cache |
| Data gone | Data is in localStorage, check F12 → Application tab |
| Can't login | Check localStorage enabled, try incognito mode |
| Styles missing | Check CSS imports in App.jsx |

---

## 🎯 Next Steps

1. ✅ Run the project
2. ✅ Test all features as user and admin
3. ✅ Explore the code structure
4. ✅ Customize colors and styling
5. ✅ Add your own products
6. ✅ Deploy to production (see README.md)

---

## 🚀 Ready? Let's Go!

```bash
npm install
npm run dev
```

Then open: **http://localhost:5173**

**Happy Shopping! 🛍️**

---

For detailed information, see README.md, SETUP_GUIDE.md, or FEATURES.md
