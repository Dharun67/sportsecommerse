'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

const CATEGORIES = ['cricket', 'football', 'tennis', 'fitness', 'running', 'swimming'];

const BRANDS = [
  'Nike', 'Adidas', 'Puma', 'Under Armour', 'New Balance', 'Reebok',
  'SG Cricket', 'Yonex', 'Cosco', 'Nivia', 'Vector X', 'Spartan',
  'Fitbit', 'Garmin', 'MyProtein', 'Optimum Nutrition', 'MuscleBlaze',
];

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<any[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Read all URL params into local state
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [filter, setFilter] = useState(searchParams.get('filter') || '');
  const [subcategory, setSubcategory] = useState(searchParams.get('subcategory') || '');

  // Re-sync when URL changes (e.g. navigating from header)
  useEffect(() => {
    setCategory(searchParams.get('category') || '');
    setBrand(searchParams.get('brand') || '');
    setSort(searchParams.get('sort') || 'newest');
    setSearch(searchParams.get('search') || '');
    setFilter(searchParams.get('filter') || '');
    setSubcategory(searchParams.get('subcategory') || '');
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [category, brand, sort, search, filter]);

  const fetchProducts = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (brand) params.set('brand', brand);
    if (sort) params.set('sort', sort);
    if (search) params.set('search', search);
    if (filter) params.set('filter', filter);

    const res = await fetch(`/api/products?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setAllProducts(data.products);
    }
    setLoading(false);
  };

  // Client-side price + subcategory filtering (these aren't in the DB schema)
  useEffect(() => {
    let filtered = [...allProducts];

    if (minPrice) filtered = filtered.filter((p) => p.price >= parseInt(minPrice));
    if (maxPrice) filtered = filtered.filter((p) => p.price <= parseInt(maxPrice));

    // subcategory is a label from the mega menu — do a loose name search
    if (subcategory) {
      const term = subcategory.replace(/-/g, ' ');
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(term) ||
        p.description?.toLowerCase().includes(term)
      );
    }

    if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);

    setProducts(filtered);
  }, [allProducts, minPrice, maxPrice, subcategory, sort]);

  // Build a human-readable page title
  const pageTitle = () => {
    if (search) return `Search: "${search}"`;
    if (brand) return `Brand: ${brand}`;
    if (filter === 'sale') return 'Sale — Up to 60% Off';
    if (filter === 'new') return 'New Arrivals';
    if (subcategory && category)
      return `${category.charAt(0).toUpperCase() + category.slice(1)} — ${subcategory.replace(/-/g, ' ')}`;
    if (category) return category.charAt(0).toUpperCase() + category.slice(1);
    return 'Shop All Products';
  };

  const clearFilters = () => {
    setCategory('');
    setBrand('');
    setMinPrice('');
    setMaxPrice('');
    setSort('newest');
    setSearch('');
    setFilter('');
    setSubcategory('');
    router.push('/shop');
  };

  const hasActiveFilters = category || brand || minPrice || maxPrice || search || filter || subcategory;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Active filter breadcrumb */}
        {hasActiveFilters && (
          <div className={styles.breadcrumb}>
            <span>Shop</span>
            {category && <><span className={styles.sep}>›</span><span>{category.charAt(0).toUpperCase() + category.slice(1)}</span></>}
            {subcategory && <><span className={styles.sep}>›</span><span>{subcategory.replace(/-/g, ' ')}</span></>}
            {brand && <><span className={styles.sep}>›</span><span>{brand}</span></>}
            {filter && <><span className={styles.sep}>›</span><span>{filter === 'sale' ? 'Sale' : 'New Arrivals'}</span></>}
          </div>
        )}

        <div className={styles.shopLayout}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.filterSection}>
              <h3>Categories</h3>
              <div className={styles.filterGroup}>
                <label className={category === '' ? styles.activeFilter : ''}>
                  <input type="radio" name="category" value="" checked={category === ''} onChange={() => { setCategory(''); setSubcategory(''); }} />
                  <span>All Sports</span>
                </label>
                {CATEGORIES.map((cat) => (
                  <label key={cat} className={category === cat ? styles.activeFilter : ''}>
                    <input type="radio" name="category" value={cat} checked={category === cat} onChange={() => { setCategory(cat); setSubcategory(''); }} />
                    <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3>Brands</h3>
              <div className={styles.filterGroup}>
                <label className={brand === '' ? styles.activeFilter : ''}>
                  <input type="radio" name="brand" value="" checked={brand === ''} onChange={() => setBrand('')} />
                  <span>All Brands</span>
                </label>
                {BRANDS.map((b) => (
                  <label key={b} className={brand.toLowerCase() === b.toLowerCase() ? styles.activeFilter : ''}>
                    <input type="radio" name="brand" value={b} checked={brand.toLowerCase() === b.toLowerCase()} onChange={() => setBrand(b)} />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3>Price Range</h3>
              <div className={styles.priceInputs}>
                <input type="number" placeholder="Min ₹" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                <span>–</span>
                <input type="number" placeholder="Max ₹" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3>Availability</h3>
              <div className={styles.filterGroup}>
                <label>
                  <input type="checkbox" readOnly checked />
                  <span>In Stock</span>
                  <span className={styles.count}>({products.filter((p) => p.stock > 0).length})</span>
                </label>
              </div>
            </div>

            {hasActiveFilters && (
              <button className={styles.clearBtn} onClick={clearFilters}>
                Clear All Filters
              </button>
            )}
          </aside>

          {/* Main Content */}
          <div className={styles.mainContent}>
            <div className={styles.header}>
              <div>
                <h1>{pageTitle()}</h1>
                <p>{loading ? 'Loading...' : `${products.length} product${products.length !== 1 ? 's' : ''} found`}</p>
              </div>

              <select
                className={styles.sortSelect}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            {/* Active filter tags */}
            {hasActiveFilters && (
              <div className={styles.filterTags}>
                {category && <span className={styles.tag}>{category} <button onClick={() => setCategory('')}>×</button></span>}
                {subcategory && <span className={styles.tag}>{subcategory.replace(/-/g, ' ')} <button onClick={() => setSubcategory('')}>×</button></span>}
                {brand && <span className={styles.tag}>{brand} <button onClick={() => setBrand('')}>×</button></span>}
                {filter && <span className={styles.tag}>{filter === 'sale' ? 'Sale' : 'New Arrivals'} <button onClick={() => setFilter('')}>×</button></span>}
                {search && <span className={styles.tag}>"{search}" <button onClick={() => setSearch('')}>×</button></span>}
                {(minPrice || maxPrice) && <span className={styles.tag}>₹{minPrice || '0'} – ₹{maxPrice || '∞'} <button onClick={() => { setMinPrice(''); setMaxPrice(''); }}>×</button></span>}
              </div>
            )}

            {loading ? (
              <div className={styles.loading}>Loading products...</div>
            ) : products.length > 0 ? (
              <div className={styles.productGrid}>
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <h2>No products found</h2>
                <p>Try adjusting your filters or <button className={styles.clearLink} onClick={clearFilters}>clear all filters</button></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ padding: '80px', textAlign: 'center', fontSize: '18px', color: '#666' }}>Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
