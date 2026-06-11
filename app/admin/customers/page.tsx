'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminCustomersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    const res = await fetch('/api/orders');
    if (res.ok) { const d = await res.json(); setOrders(d.orders); }
    setLoading(false);
  };

  // Derive unique customers from orders
  const customers = Object.values(
    orders.reduce((acc: any, order: any) => {
      const name = order.shippingAddress?.name || 'Unknown';
      if (!acc[order.userId]) {
        acc[order.userId] = { userId: order.userId, name, city: order.shippingAddress?.city, orders: 0, spent: 0 };
      }
      acc[order.userId].orders += 1;
      acc[order.userId].spent += order.total;
      return acc;
    }, {})
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1>Customers</h1>
            <p>{customers.length} unique customers</p>
          </div>
          <Link href="/admin/dashboard" className={styles.backBtn}>← Dashboard</Link>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : customers.length === 0 ? (
          <div className={styles.empty}>
            <h2>No customers yet</h2>
            <p>Customer data will appear here once orders are placed.</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr><th>Customer</th><th>City</th><th>Orders</th><th>Total Spent</th></tr>
              </thead>
              <tbody>
                {(customers as any[]).map((c) => (
                  <tr key={c.userId}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.city || '—'}</td>
                    <td>{c.orders}</td>
                    <td><strong>₹{c.spent.toLocaleString()}</strong></td>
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
