'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { gql, CART_QUERY, CREATE_ORDER_MUTATION } from '@/lib/graphql/client';
import styles from './page.module.css';

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', address: '', city: '', state: '', pincode: ''
  });

  useEffect(() => {
    gql(CART_QUERY)
      .then((d) => {
        if (!d.cart || d.cart.items.length === 0) router.push('/cart');
        else setCart(d.cart);
      })
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await gql(CREATE_ORDER_MUTATION, { shippingAddress: form });
      router.push(`/order-success?orderId=${data.createOrder._id}`);
    } catch (e: any) {
      alert(e.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  const f = (k: keyof typeof form, v: string) => setForm((prev) => ({ ...prev, [k]: v }));

  if (loading) return <div className={styles.loading}><div className={styles.spinner} /></div>;

  const shipping = (cart?.total || 0) > 999 ? 0 : 50;
  const total = (cart?.total || 0) + shipping;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Checkout</h1>

        <div className={styles.layout}>
          {/* Form */}
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.section}>
              <h2>Shipping Address</h2>
              <div className={styles.grid2}>
                <div className={styles.field}>
                  <label>Full Name *</label>
                  <input value={form.name} onChange={(e) => f('name', e.target.value)} required placeholder="Rahul Sharma" />
                </div>
                <div className={styles.field}>
                  <label>Phone Number *</label>
                  <input type="tel" value={form.phone} onChange={(e) => f('phone', e.target.value)} required placeholder="+91 98765 43210" pattern="[0-9+\s\-]{7,15}" />
                </div>
              </div>
              <div className={styles.field}>
                <label>Address *</label>
                <textarea rows={3} value={form.address} onChange={(e) => f('address', e.target.value)} required placeholder="House/Flat No., Street, Area" />
              </div>
              <div className={styles.grid3}>
                <div className={styles.field}>
                  <label>City *</label>
                  <input value={form.city} onChange={(e) => f('city', e.target.value)} required placeholder="Mumbai" />
                </div>
                <div className={styles.field}>
                  <label>State *</label>
                  <input value={form.state} onChange={(e) => f('state', e.target.value)} required placeholder="Maharashtra" />
                </div>
                <div className={styles.field}>
                  <label>Pincode *</label>
                  <input value={form.pincode} onChange={(e) => f('pincode', e.target.value)} required placeholder="400001" maxLength={6} pattern="\d{6}" />
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <h2>Payment</h2>
              <div className={styles.payNote}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1l2.09 4.26L16 6.27l-3.5 3.41.83 4.82L9 12.1l-4.33 2.4.83-4.82L2 6.27l4.91-.71L9 1z" fill="#FFB800"/></svg>
                Cash on Delivery / Pay on delivery. Online payments coming soon.
              </div>
            </div>

            <button type="submit" className={styles.placeOrderBtn} disabled={submitting}>
              {submitting ? 'Placing Order...' : `Place Order — ₹${total.toLocaleString()}`}
            </button>
          </form>

          {/* Summary */}
          <div className={styles.summary}>
            <h2>Order Summary</h2>
            {cart?.items.map((item: any) => (
              <div key={item.productId} className={styles.summaryItem}>
                <span className={styles.summaryName}>{item.product?.name} × {item.quantity}</span>
                <span>₹{((item.product?.price || 0) * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className={styles.divider} />
            <div className={styles.summaryRow}><span>Subtotal</span><span>₹{(cart?.total || 0).toLocaleString()}</span></div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span className={shipping === 0 ? styles.free : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
            </div>
            <div className={styles.summaryTotal}><span>Total</span><strong>₹{total.toLocaleString()}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
