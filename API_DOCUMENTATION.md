# Restaurant System - API Documentation

## Overview
This document describes the REST API endpoints for the Restaurant System.

## Authentication
Currently, the API uses Firebase Authentication. Include the Firebase Auth token in the Authorization header:

```
Authorization: Bearer <firebase_auth_token>
```

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### Menu Endpoints

#### Get All Menu Items
```
GET /menu
```
**Query Parameters:**
- `category` (optional): Filter by category (e.g., "burgers", "pizzas")

**Response:**
```json
[
  {
    "id": "string",
    "name": "Cheese Burger",
    "description": "Delicious burger with cheese",
    "price": 50,
    "image": "https://...",
    "category": "burgers",
    "available": true,
    "preparationTime": 15
  }
]
```

#### Create Menu Item
```
POST /menu
```
**Request Body:**
```json
{
  "name": "string",
  "description": "string",
  "price": "number",
  "image": "string",
  "category": "string",
  "available": "boolean",
  "preparationTime": "number"
}
```

#### Get Menu Item by ID
```
GET /menu/[id]
```

#### Update Menu Item
```
PUT /menu/[id]
```
**Request Body:** Same as Create (partial updates supported)

#### Delete Menu Item
```
DELETE /menu/[id]
```

### Order Endpoints

#### Get Orders
```
GET /orders
```
**Query Parameters:**
- `userId` (optional): Get specific user's orders

**Response:**
```json
[
  {
    "id": "string",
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
    "status": "pending",
    "deliveryType": "delivery",
    "paymentStatus": "pending",
    "createdAt": "ISO timestamp"
  }
]
```

#### Create Order
```
POST /orders
```
**Request Body:**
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
  "status": "pending",
  "deliveryType": "delivery|pickup|dine-in",
  "deliveryAddress": "string (optional)",
  "tableNumber": "string (optional)",
  "paymentStatus": "pending",
  "paymentMethod": "string",
  "notes": "string (optional)"
}
```

#### Get Order by ID
```
GET /orders/[id]
```

#### Update Order
```
PUT /orders/[id]
```
**Request Body (supports partial updates):**
```json
{
  "status": "confirmed|preparing|ready|delivered|cancelled",
  "paymentStatus": "completed|failed"
}
```

#### Delete Order
```
DELETE /orders/[id]
```

### Review Endpoints

#### Get Reviews
```
GET /reviews
```
**Query Parameters:**
- `menuItemId` (optional): Get reviews for specific item
- `userId` (optional): Get reviews by specific user

#### Create Review
```
POST /reviews
```
**Request Body:**
```json
{
  "orderId": "string",
  "userId": "string",
  "userName": "string",
  "rating": "number (1-5)",
  "comment": "string",
  "menuItemId": "string (optional)"
}
```

#### Get Review by ID
```
GET /reviews/[id]
```

#### Update Review
```
PUT /reviews/[id]
```
**Request Body (partial):**
```json
{
  "rating": "number",
  "comment": "string"
}
```

#### Delete Review
```
DELETE /reviews/[id]
```

### Reservation Endpoints

#### Get Reservations
```
GET /reservations
```
**Query Parameters:**
- `userId` (optional): Get user's reservations

#### Create Reservation
```
POST /reservations
```
**Request Body:**
```json
{
  "userId": "string",
  "customerName": "string",
  "email": "string",
  "phone": "string",
  "numberOfGuests": "number",
  "reservationType": "dine-in|delivery",
  "reservationDate": "ISO timestamp",
  "tableNumber": "string (optional)",
  "specialRequests": "string (optional)"
}
```

#### Get Reservation by ID
```
GET /reservations/[id]
```

#### Update Reservation
```
PUT /reservations/[id]
```
**Request Body (partial):**
```json
{
  "status": "confirmed|completed|cancelled",
  "tableNumber": "string"
}
```

#### Delete Reservation
```
DELETE /reservations/[id]
```

## Error Responses

All error responses follow this format:
```json
{
  "error": "Error message"
}
```

**Common HTTP Status Codes:**
- `200 OK`: Request succeeded
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request parameters
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Rate Limiting
Currently no rate limiting is implemented. Production deployment should add rate limiting.

## CORS
The API is configured to accept requests from the same origin (localhost:3000).

## Examples

### JavaScript/Fetch Example
```javascript
// Get menu items
const response = await fetch('/api/menu');
const items = await response.json();

// Create order
const orderResponse = await fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authToken}`
  },
  body: JSON.stringify({
    userId: 'user123',
    items: [...],
    totalAmount: 150,
    status: 'pending',
    deliveryType: 'delivery',
    paymentStatus: 'pending',
    paymentMethod: 'card'
  })
});
```

### cURL Example
```bash
# Get menu
curl http://localhost:3000/api/menu

# Create order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "items": [],
    "totalAmount": 150,
    "status": "pending",
    "deliveryType": "delivery",
    "paymentStatus": "pending",
    "paymentMethod": "card"
  }'
```

---

For more information, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)
