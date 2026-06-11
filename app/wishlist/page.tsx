'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function WishlistPage() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    const res = await fetch('/api/wishlist');
    if (res.status === 401) {
      router.push('/login');
      return;
    }
    if (res.ok) {
      const data = await res.json();
      const ids: string[] = data.wishlist || [];
      if (ids.length > 0) {
        // Fetch all products and filter by wishlist ids
        const prodRes = await fetch('/api/products');
        if (prodRes.ok) {
          const prodData = await prodRes.json();
          setProducts(prodData.products.filter((p: any) => ids.includes(p._id)));
        }
      }
    }
    setLoading(false);
  };

  const removeFromWishlist = async (productId: string) => {
    await fetch(`/api/wishlist?productId=${productId}`, { method: 'DELETE' });
    setProducts((prev) => prev.filter((p) => p._id !== productId));
  };

  const addToCart = async (productId: string) => {
    const res = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity: 1 }),
    });
    if (res.ok) router.push('/cart');
    else if (res.status === 401) router.push('/login');
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>My Wishlist</h1>

        {products.length === 0 ? (
          <div className={styles.empty}>
            <p>Your wishlist is empty.</p>
            <Link href="/shop" className={styles.shopBtn}>Browse Products</Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {products.map((product) => {
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;
              return (
                <div key={product._id} className={styles.card}>
                  <Link href={`/products/${product.slug}`} className={styles.imageWrapper}>
                    <Image
                      src={product.images?.[0] || 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'}
                      alt={product.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                    {discount > 0 && <span className={styles.badge}>{discount}% OFF</span>}
                  </Link>
                  <div className={styles.info}>
                    <Link href={`/products/${product.slug}`}>
                      <h3>{product.name}</h3>
                    </Link>
                    <div className={styles.prices}>
                      <span className={styles.price}>₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className={styles.original}>₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <div className={styles.actions}>
                      <button className={styles.cartBtn} onClick={() => addToCart(product._id)}>
                        Add to Cart
                      </button>
                      <button className={styles.removeBtn} onClick={() => removeFromWishlist(product._id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
