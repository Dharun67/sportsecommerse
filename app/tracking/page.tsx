'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

const STATUS_STEPS = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
const STATUS_INDEX: Record<string, number> = {
  pending: 0,
  processing: 1,
  shipped: 2,
  delivered: 4,
};

export default function TrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOrder(null);

    const res = await fetch('/api/orders');
    if (res.ok) {
      const data = await res.json();
      const found = data.orders?.find(
        (o: any) => o._id.slice(-8).toUpperCase() === orderId.trim().toUpperCase() || o._id === orderId.trim()
      );
      if (found) setOrder(found);
      else setError('Order not found. Please check the ID and try again.');
    } else {
      setError('Could not fetch order. Please log in and try again.');
    }
    setLoading(false);
  };

  const stepIndex = order ? (STATUS_INDEX[order.status] ?? 0) : -1;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Track Your Order</h1>
          <p>Enter the last 8 characters of your Order ID</p>
        </div>

        <div className={styles.card}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label>Order ID</label>
            <div className={styles.inputRow}>
              <input
                type="text"
                placeholder="e.g. A1B2C3D4"
                value={orderId}
                onChange={(e) => { setOrderId(e.target.value); setOrder(null); setError(''); }}
                required
              />
              <button type="submit" disabled={loading}>{loading ? 'Searching...' : 'Track'}</button>
            </div>
          </form>

          {error && <p className={styles.errorMsg}>{error}</p>}

          {order && (
            <div className={styles.result}>
              <div className={styles.orderInfo}>
                <span>Order #{order._id.slice(-8).toUpperCase()}</span>
                <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                <span>₹{order.total?.toLocaleString()}</span>
              </div>

              <div className={styles.steps}>
                {STATUS_STEPS.map((step, i) => (
                  <div
                    key={step}
                    className={`${styles.step} ${i <= stepIndex ? styles.done : ''} ${i === stepIndex ? styles.active : ''}`}
                  >
                    <div className={styles.dot}>{i < stepIndex ? '✓' : i === stepIndex ? '●' : i + 1}</div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <p className={styles.status}>
                Status: <strong>{order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}</strong>
                {order.shippingAddress && (
                  <> — Delivering to {order.shippingAddress.city}, {order.shippingAddress.state}</>
                )}
              </p>
            </div>
          )}
        </div>

        <div className={styles.help}>
          <p>
            You can also track from <Link href="/orders">My Orders</Link> ·{' '}
            Need help? <Link href="/contact">Contact support</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
