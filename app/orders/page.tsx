'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { orderService, Order } from '@/lib/services/orderService';
import './orders.css';

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setError('Please log in to view your orders');
        setLoading(false);
        return;
      }

      try {
        const userOrders = await orderService.getByUserId(user.uid);
        setOrders(userOrders.reverse()); // Most recent first
      } catch (err) {
        setError('Failed to load orders');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) return <div className="loading">Loading orders...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h1>📦 My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>
          <a href="/menu">
            <button>Browse Menu</button>
          </a>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.id?.slice(0, 8)}</h3>
                <span className={`status ${order.status}`}>{order.status.toUpperCase()}</span>
              </div>

              <div className="order-details">
                <div className="detail-item">
                  <strong>Date:</strong>
                  <span>
                    {order.createdAt?.toDate?.().toLocaleDateString()}
                  </span>
                </div>
                <div className="detail-item">
                  <strong>Type:</strong>
                  <span>{order.deliveryType}</span>
                </div>
                <div className="detail-item">
                  <strong>Total:</strong>
                  <span className="price">₵{order.totalAmount.toFixed(2)}</span>
                </div>
                <div className="detail-item">
                  <strong>Payment:</strong>
                  <span className={`payment-${order.paymentStatus}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="order-items">
                <h4>Items:</h4>
                <ul>
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.name} x {item.quantity} - ₵{(item.price * item.quantity).toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>

              {order.deliveryType === 'delivery' && order.deliveryAddress && (
                <div className="delivery-info">
                  <strong>📍 Delivery Address:</strong> {order.deliveryAddress}
                </div>
              )}

              <a href={`/orders/${order.id}`} className="track-link">
                <button>Track Order</button>
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
