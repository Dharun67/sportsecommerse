'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    const res = await fetch('/api/categories');
    if (res.ok) { const d = await res.json(); setCategories(d.categories); }
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1>Categories</h1>
            <p>{categories.length} categories</p>
          </div>
          <Link href="/admin/dashboard" className={styles.backBtn}>← Dashboard</Link>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : (
          <div className={styles.grid}>
            {categories.map((cat) => (
              <Link href={`/category/${cat.slug}`} key={cat._id} className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image src={cat.image} alt={cat.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.cardInfo}>
                  <h3>{cat.name}</h3>
                  <span className={styles.slug}>{cat.slug}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
