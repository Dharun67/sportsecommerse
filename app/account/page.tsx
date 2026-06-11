'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (!data.user) router.push('/login');
        else setUser(data.user);
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>My Account</h1>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <div className={styles.avatar}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h2 className={styles.name}>{user?.name}</h2>
            <p className={styles.email}>{user?.email}</p>

            <nav className={styles.nav}>
              <Link href="/account" className={styles.navLink}>Profile</Link>
              <Link href="/orders" className={styles.navLink}>My Orders</Link>
              <Link href="/wishlist" className={styles.navLink}>Wishlist</Link>
              <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
            </nav>
          </aside>

          <div className={styles.content}>
            <div className={styles.section}>
              <h3>Profile Information</h3>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <label>Full Name</label>
                  <p>{user?.name}</p>
                </div>
                <div className={styles.infoItem}>
                  <label>Email Address</label>
                  <p>{user?.email}</p>
                </div>
                <div className={styles.infoItem}>
                  <label>Member Since</label>
                  <p>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' }) : 'N/A'}</p>
                </div>
              </div>
            </div>

            <div className={styles.quickLinks}>
              <Link href="/orders" className={styles.quickCard}>
                <span className={styles.quickIcon}>📦</span>
                <h4>My Orders</h4>
                <p>Track and manage your orders</p>
              </Link>
              <Link href="/wishlist" className={styles.quickCard}>
                <span className={styles.quickIcon}>❤️</span>
                <h4>Wishlist</h4>
                <p>Items you've saved for later</p>
              </Link>
              <Link href="/shop" className={styles.quickCard}>
                <span className={styles.quickIcon}>🛍️</span>
                <h4>Shop Now</h4>
                <p>Browse our latest products</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
