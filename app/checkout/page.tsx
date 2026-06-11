'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { orderService, Order, OrderItem } from '@/lib/services/orderService';
import { useAuth } from '@/context/AuthContext';
import './checkout.css';

export default function CheckoutPage() {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup' | 'dine-in'>('delivery');
  const [address, setAddress] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderCreated, setOrderCreated] = useState(false);

  const handleSubmitOrder = async () => {
    if (!user) {
      setError('You must be logged in to place an order');
      return;
    }

    if (cartItems.length === 0) {
      setError('Cart is empty');
      return;
    }

    if (deliveryType === 'delivery' && !address) {
      setError('Please provide delivery address');
      return;
    }

    if (deliveryType === 'dine-in' && !tableNumber) {
      setError('Please provide table number');
      return;
    }

    setLoading(true);
    try {
      const orderItems: OrderItem[] = cartItems.map((item) => ({
        menuItemId: item.id || '',
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      const order: Order = {
        userId: user.uid,
        items: orderItems,
        totalAmount: getTotalPrice(),
        status: 'pending',
        deliveryType,
        deliveryAddress: deliveryType === 'delivery' ? address : undefined,
        tableNumber: deliveryType === 'dine-in' ? tableNumber : undefined,
        paymentStatus: 'pending',
        paymentMethod: 'card', // TODO: Add payment method selection
        notes,
        estimatedDeliveryTime:
          deliveryType === 'delivery'
            ? 30
            : deliveryType === 'pickup'
            ? 20
            : 0,
      };

      const orderId = await orderService.create(order);
      setOrderCreated(true);
      clearCart();

      // Redirect to order tracking
      setTimeout(() => {
        window.location.href = `/orders/${orderId}`;
      }, 2000);
    } catch (err) {
      setError('Failed to create order');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (orderCreated) {
    return (
      <div className="order-success">
        <h2>✅ Order Placed Successfully!</h2>
        <p>Your order is being processed. Redirecting to tracking page...</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>🛒 Checkout</h1>
      </div>

      <div className="checkout-content">
        {/* Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="order-items">
            {cartItems.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div key={item.id} className="order-item">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="price">₵{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="order-total">
                  <strong>Total: ₵{getTotalPrice().toFixed(2)}</strong>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Delivery Options */}
        <div className="delivery-section">
          <h2>Delivery Options</h2>
          <div className="delivery-options">
            <label className="delivery-option">
              <input
                type="radio"
                value="delivery"
                checked={deliveryType === 'delivery'}
                onChange={(e) => setDeliveryType(e.target.value as any)}
              />
              <span>🚚 Home Delivery</span>
            </label>
            <label className="delivery-option">
              <input
                type="radio"
                value="pickup"
                checked={deliveryType === 'pickup'}
                onChange={(e) => setDeliveryType(e.target.value as any)}
              />
              <span>📦 Pickup</span>
            </label>
            <label className="delivery-option">
              <input
                type="radio"
                value="dine-in"
                checked={deliveryType === 'dine-in'}
                onChange={(e) => setDeliveryType(e.target.value as any)}
              />
              <span>🍽️ Dine In</span>
            </label>
          </div>

          {deliveryType === 'delivery' && (
            <input
              type="text"
              placeholder="Enter delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input-field"
            />
          )}

          {deliveryType === 'dine-in' && (
            <input
              type="text"
              placeholder="Table number"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="input-field"
            />
          )}
        </div>

        {/* Special Requests */}
        <div className="requests-section">
          <h2>Special Requests</h2>
          <textarea
            placeholder="Any special requests or dietary preferences?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="textarea-field"
            rows={4}
          />
        </div>

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Place Order Button */}
        <button
          className="place-order-btn"
          onClick={handleSubmitOrder}
          disabled={loading || cartItems.length === 0}
        >
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}
