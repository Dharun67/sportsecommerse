'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    const res = await fetch('/api/orders');
    if (res.ok) { const d = await res.json(); setOrders(d.orders); }
    else setOrders([]);
    setLoading(false);
  };

  const statusColor: Record<string, string> = {
    pending: styles.pending,
    processing: styles.processing,
    shipped: styles.shipped,
    delivered: styles.delivered,
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1>Orders</h1>
            <p>{orders.length} total orders</p>
          </div>
          <Link href="/admin/dashboard" className={styles.backBtn}>← Dashboard</Link>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : orders.length === 0 ? (
          <div className={styles.empty}>
            <h2>No orders yet</h2>
            <p>Orders will appear here once customers start purchasing.</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr><th>Order ID</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td><strong>#{order._id.slice(-8).toUpperCase()}</strong></td>
                    <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      <div>{order.shippingAddress?.name}</div>
                      <small>{order.shippingAddress?.city}</small>
                    </td>
                    <td>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                    <td><strong>₹{order.total.toLocaleString()}</strong></td>
                    <td><span className={`${styles.status} ${statusColor[order.status] || styles.pending}`}>{order.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
