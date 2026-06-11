'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    lowStockProducts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/orders')
      ]);

      if (productsRes.ok && ordersRes.ok) {
        const productsData = await productsRes.json();
        const ordersData = await ordersRes.json();

        const lowStock = productsData.products.filter((p: any) => p.stock < 10).length;
        const totalRevenue = ordersData.orders.reduce((sum: number, order: any) => sum + order.total, 0);

        setStats({
          totalProducts: productsData.products.length,
          totalOrders: ordersData.orders.length,
          totalCustomers: 0, // Will be dynamic when user management is added
          totalRevenue: totalRevenue,
          lowStockProducts: lowStock
        });
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage your e-commerce platform</p>
          </div>
          <Link href="/" className={styles.backBtn}>← Back to Store</Link>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#FFF0E6' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="#FF6B00">
                <path d="M4 4h24v24H4z" stroke="#FF6B00" strokeWidth="2" fill="none"/>
                <path d="M4 12h24M12 4v24" stroke="#FF6B00" strokeWidth="2"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.totalProducts}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#E6F7FF' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="#1890FF">
                <path d="M2 2h4l4 20h16l4-12H8" stroke="#1890FF" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <circle cx="12" cy="28" r="2" fill="#1890FF"/>
                <circle cx="24" cy="28" r="2" fill="#1890FF"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.totalOrders}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#F0FDF4' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="#22C55E">
                <path d="M16 4v24M4 16h24" stroke="#22C55E" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="16" cy="16" r="12" stroke="#22C55E" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <h3>₹{(stats.totalRevenue / 1000).toFixed(1)}K</h3>
              <p>Total Revenue</p>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#FEF2F2' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="#EF4444">
                <path d="M16 8v8m0 4h.01M28 16c0 6.627-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4s12 5.373 12 12z" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <h3>{stats.lowStockProducts}</h3>
              <p>Low Stock Alert</p>
            </div>
          </div>
        </div>

        <div className={styles.quickActions}>
          <h2>Quick Actions</h2>
          <div className={styles.actionsGrid}>
            <Link href="/admin/products" className={styles.actionCard}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>Manage Products</span>
            </Link>

            <Link href="/admin/categories" className={styles.actionCard}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>Manage Categories</span>
            </Link>

            <Link href="/admin/orders" className={styles.actionCard}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M2 2h4l4 16h12l2-8H8" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>View Orders</span>
            </Link>

            <Link href="/admin/customers" className={styles.actionCard}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM3 20a9 9 0 0118 0" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>Customers</span>
            </Link>
          </div>
        </div>

        <div className={styles.recentActivity}>
          <h2>Recent Activity</h2>
          <div className={styles.activityList}>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>📦</div>
              <div>
                <p className={styles.activityText}>New order received</p>
                <p className={styles.activityTime}>2 minutes ago</p>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>✅</div>
              <div>
                <p className={styles.activityText}>Product stock updated</p>
                <p className={styles.activityTime}>15 minutes ago</p>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>👤</div>
              <div>
                <p className={styles.activityText}>New customer registered</p>
                <p className={styles.activityTime}>1 hour ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
