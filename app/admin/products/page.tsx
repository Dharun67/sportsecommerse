'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    if (res.ok) { const d = await res.json(); setProducts(d.products); }
    setLoading(false);
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1>Products</h1>
            <p>{products.length} total products</p>
          </div>
          <Link href="/admin/dashboard" className={styles.backBtn}>← Dashboard</Link>
        </div>

        <div className={styles.toolbar}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className={styles.productCell}>
                        <strong>{p.name}</strong>
                      </div>
                    </td>
                    <td><span className={styles.tag}>{p.category}</span></td>
                    <td>₹{p.price.toLocaleString()}</td>
                    <td>
                      <span className={p.stock < 10 ? styles.lowStock : styles.inStock}>
                        {p.stock}
                      </span>
                    </td>
                    <td>
                      <span className={p.featured ? styles.featured : styles.normal}>
                        {p.featured ? 'Featured' : 'Standard'}
                      </span>
                    </td>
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
