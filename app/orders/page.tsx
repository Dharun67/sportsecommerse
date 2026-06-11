'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch('/api/orders');
    if (res.ok) {
      const data = await res.json();
      setOrders(data.orders);
    } else if (res.status === 401) {
      router.push('/login');
    }
    setLoading(false);
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  if (orders.length === 0) {
    return (
      <div className={styles.empty}>
        <h1>No orders yet</h1>
        <p>Start shopping to see your orders here</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>My Orders</h1>

        <div className={styles.orders}>
          {orders.map((order: any) => (
            <div key={order._id} className={styles.order}>
              <div className={styles.orderHeader}>
                <div>
                  <h3>Order #{order._id.slice(-8).toUpperCase()}</h3>
                  <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`${styles.status} ${styles[order.status]}`}>
                  {order.status.toUpperCase()}
                </span>
              </div>

              <div className={styles.orderDetails}>
                <p><strong>Items:</strong> {order.items.length}</p>
                <p><strong>Total:</strong> ₹{order.total.toLocaleString()}</p>
                <p><strong>Shipping Address:</strong></p>
                <p className={styles.address}>
                  {order.shippingAddress.name}<br />
                  {order.shippingAddress.address}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}<br />
                  {order.shippingAddress.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
