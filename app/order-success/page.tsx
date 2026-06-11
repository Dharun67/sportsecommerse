'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import styles from './page.module.css';
import { Suspense } from 'react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.icon}>✓</div>
          <h1>Order Placed Successfully!</h1>
          {orderId && (
            <p className={styles.orderId}>
              Order ID: <strong>#{orderId.slice(-8).toUpperCase()}</strong>
            </p>
          )}
          <p className={styles.message}>
            Thank you for your purchase! We'll send you a confirmation email shortly.
            Your order will be delivered within 3–7 business days.
          </p>
          <div className={styles.actions}>
            <Link href="/orders" className={styles.primaryBtn}>Track Your Order</Link>
            <Link href="/shop" className={styles.secondaryBtn}>Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
