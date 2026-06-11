'use client';

import { useState, useEffect } from 'react';
import { Order, orderService } from '@/lib/services/orderService';
import './orders-mgmt.css';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await orderService.getAll();
      setOrders(data.reverse()); // Most recent first
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const filteredOrders =
    filterStatus === 'all'
      ? orders
      : orders.filter((order) => order.status === filterStatus);

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-mgmt-container">
      <div className="orders-mgmt-header">
        <h1>📦 Order Management</h1>
      </div>

      <div className="filter-buttons">
        {['all', 'pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'].map(
          (status) => (
            <button
              key={status}
              className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
              onClick={() => setFilterStatus(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          )
        )}
      </div>

      <div className="orders-list">
        {filteredOrders.length === 0 ? (
          <p className="no-orders">No orders with this status</p>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.id?.slice(0, 8)}</h3>
                <select
                  className={`status-select ${order.status}`}
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(order.id!, e.target.value as Order['status'])
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="ready">Ready</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="order-details-grid">
                <div className="detail">
                  <strong>Customer ID:</strong> {order.userId.slice(0, 8)}
                </div>
                <div className="detail">
                  <strong>Type:</strong> {order.deliveryType}
                </div>
                <div className="detail">
                  <strong>Total:</strong> ₵{order.totalAmount.toFixed(2)}
                </div>
                <div className="detail">
                  <strong>Payment:</strong>{' '}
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
                  <strong>📍 Delivery:</strong> {order.deliveryAddress}
                </div>
              )}

              {order.notes && (
                <div className="notes">
                  <strong>Notes:</strong> {order.notes}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
