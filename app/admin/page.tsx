'use client';

import { useState, useEffect } from 'react';
import { menuService } from '@/lib/services/menuService';
import { orderService } from '@/lib/services/orderService';
import Link from 'next/link';
import './admin.css';

export default function AdminPage() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalMenuItems: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const items = await menuService.getAll();
        const orders = await orderService.getAll();

        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        const pendingOrders = orders.filter((o) => o.status === 'pending').length;

        setStats({
          totalOrders: orders.length,
          totalMenuItems: items.length,
          totalRevenue,
          pendingOrders,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>📊 Admin Dashboard</h1>
        <p>Manage your restaurant operations</p>
      </div>

      {loading ? (
        <div className="loading">Loading dashboard...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>📦 Total Orders</h3>
              <p className="stat-number">{stats.totalOrders}</p>
            </div>
            <div className="stat-card">
              <h3>🍽️ Menu Items</h3>
              <p className="stat-number">{stats.totalMenuItems}</p>
            </div>
            <div className="stat-card">
              <h3>💰 Total Revenue</h3>
              <p className="stat-number">₵{stats.totalRevenue.toFixed(2)}</p>
            </div>
            <div className="stat-card">
              <h3>⏳ Pending Orders</h3>
              <p className="stat-number pending">{stats.pendingOrders}</p>
            </div>
          </div>

          <div className="admin-sections">
            <div className="admin-section-card">
              <h2>📋 Menu Management</h2>
              <p>Add, edit, or remove menu items</p>
              <Link href="/admin/menu">
                <button>Manage Menu</button>
              </Link>
            </div>

            <div className="admin-section-card">
              <h2>📦 Order Management</h2>
              <p>View and update order statuses</p>
              <Link href="/admin/orders">
                <button>Manage Orders</button>
              </Link>
            </div>

            <div className="admin-section-card">
              <h2>⭐ Reviews Management</h2>
              <p>View and moderate customer reviews</p>
              <Link href="/admin/reviews">
                <button>Manage Reviews</button>
              </Link>
            </div>

            <div className="admin-section-card">
              <h2>📅 Reservations</h2>
              <p>Manage table reservations</p>
              <Link href="/admin/reservations">
                <button>Manage Reservations</button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
