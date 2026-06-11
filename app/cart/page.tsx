'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { gql, CART_QUERY, UPDATE_CART_ITEM_MUTATION, REMOVE_FROM_CART_MUTATION } from '@/lib/graphql/client';
import styles from './page.module.css';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => { fetchCart(); }, []);

  const fetchCart = async () => {
    try {
      const data = await gql(CART_QUERY);
      setCart(data.cart);
    } catch (e: any) {
      if (e.message.includes('login')) router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const updateQty = async (productId: string, quantity: number) => {
    setUpdatingId(productId);
    try {
      const data = await gql(UPDATE_CART_ITEM_MUTATION, { productId, quantity });
      setCart(data.updateCartItem);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (productId: string) => {
    setUpdatingId(productId);
    try {
      const data = await gql(REMOVE_FROM_CART_MUTATION, { productId });
      setCart(data.removeFromCart);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className={styles.loading}><div className={styles.spinner} /></div>;

  if (!cart || cart.items.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>🛒</div>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <Link href="/shop" className={styles.shopBtn}>Browse Products</Link>
      </div>
    );
  }

  const shipping = cart.total > 999 ? 0 : 50;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping Cart <span>({cart.itemCount} items)</span></h1>

        <div className={styles.layout}>
          <div className={styles.items}>
            {cart.items.map((item: any) => {
              const p = item.product;
              const imgSrc = p?.images?.[0] || 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400';
              const busy = updatingId === item.productId;

              return (
                <div key={item.productId} className={`${styles.item} ${busy ? styles.itemBusy : ''}`}>
                  <Link href={`/products/${p?.slug || ''}`} className={styles.itemImage}>
                    <Image src={imgSrc} alt={p?.name || 'Product'} fill style={{ objectFit: 'cover' }} />
                  </Link>

                  <div className={styles.itemInfo}>
                    <Link href={`/products/${p?.slug || ''}`}>
                      <h3>{p?.name}</h3>
                    </Link>
                    <p className={styles.itemPrice}>₹{(p?.price || 0).toLocaleString()}</p>
                  </div>

                  <div className={styles.itemQty}>
                    <button onClick={() => updateQty(item.productId, item.quantity - 1)} disabled={busy || item.quantity <= 1}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQty(item.productId, item.quantity + 1)} disabled={busy || item.quantity >= (p?.stock || 99)}>+</button>
                  </div>

                  <div className={styles.itemTotal}>
                    <p>₹{((p?.price || 0) * item.quantity).toLocaleString()}</p>
                    <button className={styles.removeBtn} onClick={() => removeItem(item.productId)} disabled={busy}>
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.summary}>
            <h2>Order Summary</h2>
            <div className={styles.summaryRow}><span>Subtotal ({cart.itemCount} items)</span><span>₹{cart.total.toLocaleString()}</span></div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span className={shipping === 0 ? styles.free : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
            </div>
            {shipping > 0 && (
              <p className={styles.shippingNote}>Add ₹{(999 - cart.total).toLocaleString()} more for free shipping</p>
            )}
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>₹{(cart.total + shipping).toLocaleString()}</span>
            </div>
            <Link href="/checkout" className={styles.checkoutBtn}>Proceed to Checkout →</Link>
            <Link href="/shop" className={styles.continueBtn}>← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
