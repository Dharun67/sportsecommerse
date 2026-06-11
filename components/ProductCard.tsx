'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import { gql, ADD_TO_CART_MUTATION, ADD_TO_WISHLIST_MUTATION, REMOVE_FROM_WISHLIST_MUTATION } from '@/lib/graphql/client';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800';

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setCartLoading(true);
    try {
      await gql(ADD_TO_CART_MUTATION, { productId: product._id, quantity: 1 });
      router.push('/cart');
    } catch (err: any) {
      if (err.message?.includes('login')) router.push('/login');
      else alert('Failed to add to cart. Please try again.');
    }
    setCartLoading(false);
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      if (isWishlisted) {
        await gql(REMOVE_FROM_WISHLIST_MUTATION, { productId: product._id });
        setIsWishlisted(false);
      } else {
        await gql(ADD_TO_WISHLIST_MUTATION, { productId: product._id });
        setIsWishlisted(true);
      }
    } catch (err: any) {
      if (err.message?.includes('login')) router.push('/login');
    }
  };

  return (
    <div className={styles.card}>
      <Link href={`/products/${product.slug}`} className={styles.imageWrapper}>
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectFit: 'cover' }}
          priority={false}
        />
        {discount > 0 && <span className={styles.discount}>{discount}% OFF</span>}
        {product.stock < 10 && product.stock > 0 && (
          <span className={styles.lowStock}>Only {product.stock} left</span>
        )}
      </Link>

      <button
        className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
        onClick={handleWishlist}
        aria-label="Toggle wishlist"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill={isWishlisted ? '#FF6B00' : 'none'} stroke={isWishlisted ? '#FF6B00' : 'currentColor'} strokeWidth="1.5">
          <path d="M10 18.35l-1.45-1.32C3.4 12.36 0 9.28 0 5.5 0 2.42 2.42 0 5.5 0 7.24 0 8.91.81 10 2.09 11.09.81 12.76 0 14.5 0 17.58 0 20 2.42 20 5.5c0 3.78-3.4 6.86-8.55 11.54L10 18.35z" />
        </svg>
      </button>

      <div className={styles.content}>
        <Link href={`/products/${product.slug}`}>
          {product.brand && <p className={styles.brand}>{product.brand}</p>}
          <h3 className={styles.name}>{product.name}</h3>

          {product.rating && product.rating > 0 && (
            <div className={styles.rating}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill={i < Math.floor(product.rating!) ? '#FFB800' : '#E5E5E5'}
                  >
                    <path d="M7 0l1.545 4.755h5l-4.045 2.94 1.545 4.755L7 9.51l-4.045 2.94 1.545-4.755L.455 4.755h5L7 0z" />
                  </svg>
                ))}
              </div>
              {product.reviews && (
                <span className={styles.ratingCount}>({product.reviews})</span>
              )}
            </div>
          )}

          <div className={styles.priceSection}>
            <div className={styles.prices}>
              <span className={styles.price}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className={styles.originalPrice}>
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </Link>

        {product.stock > 0 ? (
          <button
            className={styles.addToCart}
            onClick={handleAddToCart}
            disabled={cartLoading}
          >
            {cartLoading ? (
              'Adding...'
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M1 1h2l2 10h10l2-6H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="7" cy="16" r="1" fill="currentColor" />
                  <circle cx="15" cy="16" r="1" fill="currentColor" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
        ) : (
          <button className={styles.outOfStockBtn} disabled>
            Out of Stock
          </button>
        )}
      </div>
    </div>
  );
}
