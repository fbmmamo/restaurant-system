# 🍽️ Restaurant Service System - Complete Guide

A full-stack restaurant management and ordering system built with **Next.js 16**, **Firebase**, and **React 19**.

## ✨ Features

### 👥 For Customers
- 🍽️ Browse menu with category filtering
- 🛒 Shopping cart with checkout
- 💳 Multiple delivery options (Dine-in, Delivery, Pickup)
- 📦 Real-time order tracking
- 📅 Table reservations
- ⭐ Rate and review dishes
- 🔐 User authentication

### 👨‍💼 For Administrators
- 📊 Dashboard with business statistics
- 🍽️ Menu management (Add, edit, delete items)
- 📦 Order management with status updates
- 📅 Reservation management
- ⭐ Review moderation
- 📈 Sales tracking

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Firebase project (free at [firebase.google.com](https://firebase.google.com))

### Setup in 3 Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure Firebase** (see SETUP_GUIDE.md for details)
   ```bash
   # Copy .env.local and add your Firebase credentials
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   # ... other credentials
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 5 minutes
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Complete setup with Firebase configuration
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - API reference and examples

## 🏗️ Project Structure

```
app/
├── page.tsx              # Home page
├── menu/                 # Customer menu
├── orders/               # Order tracking
├── checkout/             # Checkout flow
├── reservations/         # Table booking
├── admin/                # Admin panel
└── api/                  # REST API endpoints

lib/
├── firebase.ts           # Firebase config
└── services/             # Business logic
    ├── menuService.ts
    ├── orderService.ts
    ├── reviewService.ts
    └── reservationService.ts

context/
├── CartContext.tsx       # Shopping cart state
└── AuthContext.tsx       # Authentication state
```

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/menu` | List all menu items |
| POST | `/api/menu` | Create menu item (admin) |
| GET | `/api/orders` | List orders (admin) or user's orders |
| POST | `/api/orders` | Create new order |
| PUT | `/api/orders/[id]` | Update order status |
| GET | `/api/reviews` | List reviews |
| POST | `/api/reviews` | Create review |
| GET | `/api/reservations` | List reservations |
| POST | `/api/reservations` | Create reservation |

Full API docs in [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.2.7 | Framework |
| React | 19.2.4 | UI Library |
| Firebase | Latest | Backend/Database |
| TypeScript | 5+ | Type Safety |
| Tailwind CSS | 4 | Styling |

## 📊 Database Schema

### Collections in Firestore:
- **menu** - Restaurant dishes
- **orders** - Customer orders with items
- **reviews** - Customer ratings and feedback
- **reservations** - Table bookings

See SETUP_GUIDE.md for detailed schema.

## 🔐 Security

- Firebase Authentication for user login
- Firestore security rules (provided in SETUP_GUIDE.md)
- TypeScript for type safety
- Protected admin routes
- Secure API endpoints

## 🎯 Key Pages

| Page | Route | Features |
|------|-------|----------|
| Home | `/` | Welcome & features |
| Menu | `/menu` | Browse & add to cart |
| Checkout | `/checkout` | Complete purchase |
| Orders | `/orders` | Track status |
| Reservations | `/reservations` | Book table |
| Admin Dashboard | `/admin` | Statistics |
| Menu Manager | `/admin/menu` | CRUD operations |
| Order Manager | `/admin/orders` | Status updates |

## 📦 Commands

```bash
# Development
npm run dev          # Start dev server

# Building
npm run build        # Build for production
npm start           # Start production server

# Linting
npm run lint        # Check code style
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel.com
3. Add environment variables
4. Deploy!

See [SETUP_GUIDE.md](./SETUP_GUIDE.md#deployment) for details.

## 💡 Next Steps

1. Read [QUICKSTART.md](./QUICKSTART.md) to get running
2. Create Firebase project
3. Add sample menu items
4. Customize styling
5. Deploy to Vercel

## 🆘 Troubleshooting

**Firebase not connecting?**
- Verify `.env.local` has correct credentials
- Check Firestore is enabled
- See SETUP_GUIDE.md

**Admin pages not working?**
- Ensure user is authenticated
- Check Firestore security rules
- Verify user exists in Firebase Console

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [React Docs](https://react.dev)

## 📄 License

MIT License - Free to use and modify

---

**Ready to serve? Start with [QUICKSTART.md](./QUICKSTART.md)!** 🎉
