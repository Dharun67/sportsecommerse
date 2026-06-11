'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { gql, PRODUCT_QUERY, REVIEWS_QUERY, ADD_TO_CART_MUTATION, ADD_TO_WISHLIST_MUTATION, ADD_REVIEW_MUTATION } from '@/lib/graphql/client';
import styles from './page.module.css';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError('');
    Promise.all([
      gql(PRODUCT_QUERY, { slug }),
      gql(REVIEWS_QUERY, { productId: slug }),
    ])
      .then(([pData, rData]) => {
        if (pData?.product) {
          const p = pData.product;
          if (!p.images || p.images.length === 0) p.images = ['https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'];
          setProduct(p);
          // Fetch reviews using _id after we have it
          return gql(REVIEWS_QUERY, { productId: p._id });
        } else {
          setError('Product not found');
        }
        return { reviews: rData.reviews || [] };
      })
      .then((rData: any) => { if (rData?.reviews) setReviews(rData.reviews); })
      .catch(() => setError('Failed to load product'))
      .finally(() => setLoading(false));
  }, [slug]);

  const addToCart = async () => {
    setCartLoading(true);
    try {
      await gql(ADD_TO_CART_MUTATION, { productId: product._id, quantity });
      router.push('/cart');
    } catch (e: any) {
      if (e.message.includes('login')) router.push('/login');
      else alert(e.message);
    }
    setCartLoading(false);
  };

  const toggleWishlist = async () => {
    setWishlistLoading(true);
    try {
      await gql(ADD_TO_WISHLIST_MUTATION, { productId: product._id });
      setWishlisted(true);
    } catch (e: any) {
      if (e.message.includes('login')) router.push('/login');
    }
    setWishlistLoading(false);
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitting(true);
    try {
      const data = await gql(ADD_REVIEW_MUTATION, { productId: product._id, ...reviewForm });
      setReviews((prev) => [data.addReview, ...prev]);
      setReviewForm({ rating: 5, comment: '' });
    } catch (e: any) {
      if (e.message.includes('login')) router.push('/login');
      else alert(e.message);
    }
    setReviewSubmitting(false);
  };

  if (loading) return (
    <div className={styles.loadingPage}>
      <div className={styles.loadingSpinner} />
      <p>Loading product...</p>
    </div>
  );

  if (error || !product) return (
    <div className={styles.notFound}>
      <h1>Product Not Found</h1>
      <p>The product you're looking for doesn't exist or has been removed.</p>
      <Link href="/shop" className={styles.shopBtn}>Browse All Products</Link>
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span>›</span>
          <Link href="/shop">Shop</Link>
          <span>›</span>
          <Link href={`/category/${product.category}`}>{product.category}</Link>
          <span>›</span>
          <span>{product.name}</span>
        </nav>

        <div className={styles.productLayout}>
          {/* Image Section */}
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'contain' }}
                priority
              />
              {product.discount && product.discount > 0 && (
                <span className={styles.discountBadge}>{product.discount}% OFF</span>
              )}
              {product.stock === 0 && (
                <div className={styles.outOfStockOverlay}>Out of Stock</div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className={styles.thumbnails}>
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    className={`${styles.thumbnail} ${selectedImage === idx ? styles.active : ''}`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <Image src={img} alt={`View ${idx + 1}`} fill style={{ objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className={styles.infoSection}>
            {product.brand && <p className={styles.brand}>{product.brand}</p>}
            <h1 className={styles.productName}>{product.name}</h1>

            {/* Rating */}
            {(product.rating ?? 0) > 0 && (
              <div className={styles.ratingRow}>
                <div className={styles.stars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="16" height="16" viewBox="0 0 14 14" fill={s <= Math.round(product.rating) ? '#FFB800' : '#E5E5E5'}>
                      <path d="M7 0l1.545 4.755h5l-4.045 2.94 1.545 4.755L7 9.51l-4.045 2.94 1.545-4.755L.455 4.755h5L7 0z" />
                    </svg>
                  ))}
                </div>
                <span className={styles.ratingText}>{product.rating} ({product.reviews} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className={styles.priceSection}>
              <span className={styles.price}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</span>
                  <span className={styles.savingsTag}>Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className={styles.stockRow}>
              {product.stock > 0 ? (
                <span className={styles.inStock}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l3.5 3.5L12 3" stroke="#22C55E" strokeWidth="2" strokeLinecap="round"/></svg>
                  In Stock {product.stock < 10 && `— Only ${product.stock} left!`}
                </span>
              ) : (
                <span className={styles.outOfStock}>✗ Out of Stock</span>
              )}
            </div>

            {product.stock > 0 && (
              <>
                {/* Quantity */}
                <div className={styles.quantitySection}>
                  <label>Quantity</label>
                  <div className={styles.quantityControl}>
                    <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1}>−</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} disabled={quantity >= product.stock}>+</button>
                  </div>
                </div>

                {/* Actions */}
                <div className={styles.actionRow}>
                  <button className={styles.addToCartBtn} onClick={addToCart} disabled={cartLoading}>
                    {cartLoading ? 'Adding...' : '🛒 Add to Cart'}
                  </button>
                  <button
                    className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''}`}
                    onClick={toggleWishlist}
                    disabled={wishlistLoading}
                    title={wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                  >
                    <svg width="22" height="22" viewBox="0 0 22 22" fill={wishlisted ? '#FF6B00' : 'none'} stroke={wishlisted ? '#FF6B00' : 'currentColor'} strokeWidth="1.5">
                      <path d="M11 19l-7-7c-2-2-2-5 0-7s5-2 7 0c2-2 5-2 7 0s2 5 0 7l-7 7z" />
                    </svg>
                  </button>
                </div>
              </>
            )}

            {/* Meta */}
            <div className={styles.meta}>
              <div className={styles.metaItem}><span>Category</span><Link href={`/category/${product.category}`}>{product.category}</Link></div>
              {product.brand && <div className={styles.metaItem}><span>Brand</span><span>{product.brand}</span></div>}
              <div className={styles.metaItem}><span>SKU</span><span>{product._id.slice(-8).toUpperCase()}</span></div>
            </div>

            {/* Badges */}
            <div className={styles.badges}>
              <div className={styles.badge}><span>🔒</span>Secure Payment</div>
              <div className={styles.badge}><span>🚚</span>Free Shipping ₹999+</div>
              <div className={styles.badge}><span>↩️</span>30-Day Returns</div>
            </div>
          </div>
        </div>

        {/* Tabs: Description + Reviews */}
        <div className={styles.tabs}>
          <div className={styles.tabBar}>
            <button className={`${styles.tab} ${activeTab === 'description' ? styles.activeTab : ''}`} onClick={() => setActiveTab('description')}>Description</button>
            <button className={`${styles.tab} ${activeTab === 'reviews' ? styles.activeTab : ''}`} onClick={() => setActiveTab('reviews')}>Reviews ({reviews.length})</button>
          </div>

          {activeTab === 'description' && (
            <div className={styles.tabContent}>
              <p className={styles.description}>{product.description}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className={styles.tabContent}>
              {/* Review Form */}
              <div className={styles.reviewForm}>
                <h3>Write a Review</h3>
                <form onSubmit={submitReview}>
                  <div className={styles.starSelect}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button type="button" key={s} onClick={() => setReviewForm((f) => ({ ...f, rating: s }))}>
                        <svg width="24" height="24" viewBox="0 0 14 14" fill={s <= reviewForm.rating ? '#FFB800' : '#E5E5E5'}>
                          <path d="M7 0l1.545 4.755h5l-4.045 2.94 1.545 4.755L7 9.51l-4.045 2.94 1.545-4.755L.455 4.755h5L7 0z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder="Share your experience with this product..."
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                    rows={4}
                    required
                    className={styles.reviewTextarea}
                  />
                  <button type="submit" className={styles.reviewSubmitBtn} disabled={reviewSubmitting}>
                    {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>

              {/* Reviews list */}
              {reviews.length === 0 ? (
                <p className={styles.noReviews}>No reviews yet. Be the first to review!</p>
              ) : (
                <div className={styles.reviewsList}>
                  {reviews.map((r) => (
                    <div key={r._id} className={styles.reviewItem}>
                      <div className={styles.reviewHeader}>
                        <strong>{r.userName}</strong>
                        <div className={styles.stars}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill={s <= r.rating ? '#FFB800' : '#E5E5E5'}>
                              <path d="M7 0l1.545 4.755h5l-4.045 2.94 1.545 4.755L7 9.51l-4.045 2.94 1.545-4.755L.455 4.755h5L7 0z" />
                            </svg>
                          ))}
                        </div>
                        <span className={styles.reviewDate}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                      </div>
                      <p>{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
