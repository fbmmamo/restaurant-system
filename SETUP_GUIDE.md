# 🍽️ Restaurant System - Complete Setup Guide

A full-stack restaurant management and ordering system built with Next.js 16, Firebase, and React.

## Features

✅ **Customer Features:**
- Browse restaurant menu with categories
- Add items to cart and checkout
- Multiple delivery options (Dine-in, Delivery, Pickup)
- Track order status in real-time
- Make table reservations
- Rate and review dishes and service
- User authentication with Firebase

✅ **Admin Features:**
- Dashboard with statistics
- Menu management (Add, edit, delete items)
- Order management with status updates
- Reservation management
- Review moderation
- Real-time order tracking

✅ **Technical Features:**
- RESTful API endpoints for all operations
- Firebase Firestore database
- Firebase Authentication
- TypeScript for type safety
- Responsive design with CSS
- Context API for state management

## Project Structure

```
restaurant-system/
├── app/
│   ├── api/                    # API routes
│   │   ├── menu/              # Menu endpoints
│   │   ├── orders/            # Order endpoints
│   │   ├── reviews/           # Review endpoints
│   │   └── reservations/      # Reservation endpoints
│   ├── admin/                 # Admin pages
│   │   ├── page.tsx          # Dashboard
│   │   ├── menu/             # Menu management
│   │   ├── orders/           # Order management
│   │   ├── reviews/          # Review management
│   │   └── reservations/     # Reservation management
│   ├── menu/                 # Customer menu
│   ├── orders/               # Order tracking
│   ├── reservations/         # Reservations
│   ├── checkout/             # Checkout page
│   ├── page.tsx              # Home page
│   └── layout.tsx            # Root layout
├── context/
│   ├── CartContext.tsx       # Cart state management
│   └── AuthContext.tsx       # Authentication state
├── lib/
│   ├── firebase.ts           # Firebase config
│   └── services/             # Business logic services
│       ├── menuService.ts
│       ├── orderService.ts
│       ├── reviewService.ts
│       └── reservationService.ts
└── public/                   # Static assets
```

## Prerequisites

- Node.js 16+ and npm/yarn
- Firebase project (https://console.firebase.google.com)
- Stripe account (optional, for payment processing)

## Setup Instructions

### 1. **Install Dependencies**

```bash
npm install
# or
yarn install
```

### 2. **Firebase Configuration**

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or select existing one
3. Enable these services:
   - **Authentication**: Enable Email/Password, Google, and other providers
   - **Firestore Database**: Create in production mode
   - **Storage**: For storing menu item images

4. Get your Firebase credentials:
   - Go to Project Settings → Service Accounts
   - Click "Generate New Private Key"
   - Copy the configuration values

5. Update `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyB_Fh8TBli5w6S-8fRRuLTiR0tKZFQ-YBo
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=restaurant-service-a3457.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=restaurant-service-a3457
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=restaurant-service-a3457.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=188531420630
NEXT_PUBLIC_FIREBASE_APP_ID=1:188531420630:web:97c3b2a0d997b929d9c877
```

### 3. **Setup Firestore Collections**

Create these collections in Firestore:

**Collection: `menu`**
```json
{
  "name": "string",
  "description": "string",
  "price": "number",
  "image": "string (URL)",
  "category": "string",
  "available": "boolean",
  "preparationTime": "number"
}
```

**Collection: `orders`**
```json
{
  "userId": "string",
  "items": [
    {
      "menuItemId": "string",
      "name": "string",
      "price": "number",
      "quantity": "number"
    }
  ],
  "totalAmount": "number",
  "status": "pending | confirmed | preparing | ready | delivered | cancelled",
  "deliveryType": "delivery | pickup | dine-in",
  "deliveryAddress": "string (optional)",
  "tableNumber": "string (optional)",
  "paymentStatus": "pending | completed | failed",
  "paymentMethod": "string",
  "notes": "string",
  "createdAt": "timestamp",
  "estimatedDeliveryTime": "number"
}
```

**Collection: `reviews`**
```json
{
  "orderId": "string",
  "userId": "string",
  "userName": "string",
  "rating": "number (1-5)",
  "comment": "string",
  "menuItemId": "string (optional)",
  "createdAt": "timestamp",
  "helpful": "number"
}
```

**Collection: `reservations`**
```json
{
  "userId": "string",
  "customerName": "string",
  "email": "string",
  "phone": "string",
  "numberOfGuests": "number",
  "reservationType": "dine-in | delivery",
  "reservationDate": "timestamp",
  "tableNumber": "string (optional)",
  "specialRequests": "string",
  "status": "pending | confirmed | completed | cancelled",
  "createdAt": "timestamp"
}
```

### 4. **Run Development Server**

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu?category=burgers` - Get items by category
- `POST /api/menu` - Create menu item (admin)
- `GET /api/menu/[id]` - Get menu item
- `PUT /api/menu/[id]` - Update menu item (admin)
- `DELETE /api/menu/[id]` - Delete menu item (admin)

### Orders
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders?userId=xxx` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details
- `PUT /api/orders/[id]` - Update order status
- `DELETE /api/orders/[id]` - Delete order

### Reviews
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews?menuItemId=xxx` - Get reviews for item
- `POST /api/reviews` - Create review
- `GET /api/reviews/[id]` - Get review
- `PUT /api/reviews/[id]` - Update review
- `DELETE /api/reviews/[id]` - Delete review

### Reservations
- `GET /api/reservations` - Get all reservations (admin)
- `GET /api/reservations?userId=xxx` - Get user's reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations/[id]` - Get reservation
- `PUT /api/reservations/[id]` - Update reservation
- `DELETE /api/reservations/[id]` - Delete reservation

## Usage Guide

### For Customers

1. **Browse Menu**: Visit `/menu` to see all available dishes
2. **Add to Cart**: Click "Add to Cart" on any item
3. **Checkout**: Click "Proceed to Checkout" to complete your order
4. **Track Order**: Visit `/orders` to track your order status
5. **Book a Table**: Go to `/reservations` to make a reservation
6. **Leave a Review**: After order delivery, you can rate the service

### For Administrators

1. **Access Admin Panel**: Visit `/admin` (requires proper authentication)
2. **Manage Menu**: 
   - Add new dishes with description, price, and prep time
   - Edit existing items
   - Mark items as unavailable

3. **Manage Orders**:
   - View all orders
   - Update order status (Pending → Confirmed → Preparing → Ready → Delivered)
   - Track delivery information

4. **Manage Reservations**:
   - View all reservations
   - Confirm or cancel reservations
   - Assign table numbers

5. **Manage Reviews**:
   - Monitor customer feedback
   - Delete inappropriate reviews
   - Track ratings and helpful votes

## Authentication

The system uses Firebase Authentication. To protect admin routes:

1. Enable Email/Password authentication in Firebase Console
2. Add admin users manually in Firebase Console
3. Implement custom claims or check user email domain for admin access

```typescript
// Example: Check if user is admin
const isAdmin = user?.email?.endsWith('@restaurant.com');
```

## Optional: Stripe Payment Integration

1. Sign up at [Stripe](https://stripe.com)
2. Add Stripe keys to `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

3. Create payment route in `app/api/payments/route.ts`

## Database Security Rules (Firestore)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public menu access
    match /menu/{document=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }

    // Orders - users can only see their own
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                     (request.auth.uid == resource.data.userId || 
                      request.auth.token.admin == true);
      allow create: if request.auth != null;
      allow update: if request.auth != null && request.auth.token.admin == true;
      allow delete: if request.auth != null && request.auth.token.admin == true;
    }

    // Reviews
    match /reviews/{document=**} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.token.admin == true;
    }

    // Reservations
    match /reservations/{resId} {
      allow read: if request.auth != null && 
                     (request.auth.uid == resource.data.userId || 
                      request.auth.token.admin == true);
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy with one click

### Deploy to Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Troubleshooting

### Firebase Connection Issues
- Verify `.env.local` has correct Firebase credentials
- Check Firestore security rules allow your operations
- Ensure Firebase services are enabled in console

### Authentication Problems
- Clear browser cookies and localStorage
- Verify user exists in Firebase Console
- Check authentication provider is enabled

### Image Not Loading
- Use full HTTPS URLs for image paths
- Verify Firebase Storage is configured if using it
- Check CORS settings

## Next Steps

1. **Customize Styling**: Edit CSS files in respective directories
2. **Add Payment Processing**: Integrate Stripe or Razorpay
3. **Implement Email Notifications**: Add SendGrid or Firebase Email
4. **Add Maps Integration**: For delivery tracking
5. **Mobile App**: Build React Native version using same Firebase backend

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## License

MIT License - Free to use and modify

---

**Built with ❤️ using Next.js 16 and Firebase**
