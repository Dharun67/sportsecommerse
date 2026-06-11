import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import connectDB from '@/lib/mongodb';
import ProductModel from '@/models/Product';
import CategoryModel from '@/models/Category';
import styles from './page.module.css';

// Force dynamic rendering — page fetches live DB data
export const dynamic = 'force-dynamic';

async function getHomeData() {
  await connectDB();
  const [allProducts, categories] = await Promise.all([
    ProductModel.find().sort({ createdAt: -1 }).limit(16).lean(),
    CategoryModel.find().lean(),
  ]);
  const products = JSON.parse(JSON.stringify(allProducts));
  const cats = JSON.parse(JSON.stringify(categories));
  return {
    newArrivals: products.slice(0, 4),
    bestSellers: products.filter((p: any) => p.featured).slice(0, 4),
    trendingProducts: products.slice(4, 8),
    flashDeals: products.slice(8, 12),
    categories: cats,
  };
}

export default async function Home() {
  const { newArrivals, bestSellers, trendingProducts, flashDeals, categories } = await getHomeData();

  return (
    <div className={styles.home}>
      {/* Announcement Bar */}
      <div className={styles.announcementBar}>
        <div className={styles.announcements}>
          <span>🔥 Flash Sale - Up to 60% OFF</span>
          <span>✓ Free Shipping on Orders Above ₹999</span>
          <span>⚡ Use Code: SPORTS60</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroSlide}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>WINTER SPORTS COLLECTION 2024</span>
            <h1>Performance<br/>Meets <span>Excellence</span></h1>
            <p>Engineered for Champions. Designed for Victory.<br/>Discover the latest generation of professional sports gear.</p>
            <div className={styles.heroActions}>
              <Link href="/shop?filter=men" className={styles.heroBtnPrimary}>Shop Men</Link>
              <Link href="/shop?filter=women" className={styles.heroBtnSecondary}>Shop Women</Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=800&fit=crop"
              alt="Sports Equipment"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className={styles.stats}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <h3>50K+</h3>
              <p>Happy Customers</p>
            </div>
            <div className={styles.statItem}>
              <h3>1000+</h3>
              <p>Premium Products</p>
            </div>
            <div className={styles.statItem}>
              <h3>100+</h3>
              <p>Global Brands</p>
            </div>
            <div className={styles.statItem}>
              <h3>4.9★</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Sports */}
      <section className={styles.shopBySports}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Explore Sports</h2>
            <p>Find your perfect sport and dominate the game</p>
          </div>
          <div className={styles.sportsGrid}>
            {categories.map((category: any) => (
              <Link key={category._id} href={`/category/${category.slug}`} className={styles.sportCard}>
                <div className={styles.sportImage}>
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className={styles.sportOverlay}>
                    <h3>{category.name}</h3>
                    <span className={styles.exploreBtn}>Explore →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Showcase */}
      <section className={styles.collections}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Featured Collections</h2>
            <p>Curated sets for every athlete</p>
          </div>
          <div className={styles.collectionsGrid}>
            <Link href="/category/cricket" className={styles.collectionCard}>
              <Image src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=600&fit=crop" alt="Cricket" fill style={{ objectFit: 'cover' }} />
              <div className={styles.collectionContent}>
                <h3>Cricket Essentials</h3>
                <p>From bats to protective gear</p>
                <span className={styles.shopLink}>Shop Collection →</span>
              </div>
            </Link>
            <Link href="/category/fitness" className={styles.collectionCard}>
              <Image src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop" alt="Fitness" fill style={{ objectFit: 'cover' }} />
              <div className={styles.collectionContent}>
                <h3>Home Gym Setup</h3>
                <p>Build your perfect workout space</p>
                <span className={styles.shopLink}>Shop Collection →</span>
              </div>
            </Link>
            <Link href="/category/running" className={styles.collectionCard}>
              <Image src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop" alt="Running" fill style={{ objectFit: 'cover' }} />
              <div className={styles.collectionContent}>
                <h3>Running Elite</h3>
                <p>Professional marathon gear</p>
                <span className={styles.shopLink}>Shop Collection →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Brands */}
      <section className={styles.brands}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Official Partner Brands</h2>
            <p>Authentic products from world leaders</p>
          </div>
          <div className={styles.brandsSlider}>
            {['Nike', 'Adidas', 'Puma', 'Under Armour', 'New Balance', 'Reebok'].map((brand, idx) => (
              <Link key={idx} href={`/shop?brand=${brand.toLowerCase()}`} className={styles.brandItem}>
                <div className={styles.brandLogo}>{brand}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.label}>JUST DROPPED</span>
              <h2>New Arrivals</h2>
              <p>Fresh drops from top brands</p>
            </div>
            <Link href="/shop?sort=newest" className={styles.viewAll}>
              View All
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          <div className={styles.productGrid}>
            {newArrivals.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className={styles.flashSale}>
        <div className={styles.container}>
          <div className={styles.flashHeader}>
            <div>
              <span className={styles.flashBadge}>⚡ FLASH DEALS</span>
              <h2>Limited Time Offers</h2>
              <p>Grab them before they're gone</p>
            </div>
            <div className={styles.countdown}>
              <div className={styles.timeBox}>
                <span>23</span>
                <label>Hours</label>
              </div>
              <div className={styles.timeBox}>
                <span>45</span>
                <label>Mins</label>
              </div>
              <div className={styles.timeBox}>
                <span>12</span>
                <label>Secs</label>
              </div>
            </div>
          </div>
          <div className={styles.productGrid}>
            {flashDeals.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.label}>FAN FAVORITES</span>
              <h2>Best Sellers</h2>
              <p>Most loved by our community</p>
            </div>
            <Link href="/shop?sort=popular" className={styles.viewAll}>
              View All
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          <div className={styles.productGrid}>
            {bestSellers.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.label}>WHAT'S HOT</span>
              <h2>Trending Now</h2>
              <p>Most searched this week</p>
            </div>
            <Link href="/shop?sort=trending" className={styles.viewAll}>
              View All
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          <div className={styles.productGrid}>
            {trendingProducts.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Athlete Campaign */}
      <section className={styles.athleteCampaign}>
        <div className={styles.campaignContent}>
          <div className={styles.campaignText}>
            <span className={styles.athleteBadge}>ATHLETE SPOTLIGHT</span>
            <h2>Train Like a<br/>Champion</h2>
            <p>"Every record is meant to be broken. With the right gear, anything is possible."</p>
            <span className={styles.athleteName}>— Virat Kohli, Cricket Icon</span>
            <Link href="/shop" className={styles.campaignBtn}>Shop the Collection</Link>
          </div>
          <div className={styles.campaignImage}>
            <Image src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=1000&fit=crop" alt="Athlete" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>What Athletes Say</h2>
            <p>Real reviews from real champions</p>
          </div>
          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard}>
              <div className={styles.rating}>★★★★★</div>
              <p>"Best sports equipment store! Quality products and lightning-fast delivery. My team swears by ChampionHub!"</p>
              <div className={styles.author}>
                <strong>Rahul Sharma</strong>
                <span>Professional Cricketer</span>
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <div className={styles.rating}>★★★★★</div>
              <p>"Amazing collection and unbeatable prices. The customer service team is incredibly helpful and knowledgeable."</p>
              <div className={styles.author}>
                <strong>Priya Patel</strong>
                <span>Fitness Coach</span>
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <div className={styles.rating}>★★★★★</div>
              <p>"100% genuine products from top brands. ChampionHub is now my go-to store for all sports needs!"</p>
              <div className={styles.author}>
                <strong>Amit Kumar</strong>
                <span>Football Athlete</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className={styles.instagram}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>#ChampionHubAthletes</h2>
            <p>Join our community of champions</p>
          </div>
          <div className={styles.instagramGrid}>
            {[1,2,3,4,5,6].map((i) => (
              <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.instagramCard}>
                <Image src={`https://images.unsplash.com/photo-${1540747913346 + i}-19e32dc3e97e?w=400&h=400&fit=crop`} alt="Instagram" fill style={{ objectFit: 'cover' }} />
                <div className={styles.instagramOverlay}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>
          <Link href="https://instagram.com" className={styles.followBtn}>Follow @championhub</Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className={styles.newsletter}>
        <div className={styles.container}>
          <div className={styles.newsletterContent}>
            <h2>Join the ChampionHub Community</h2>
            <p>Get exclusive deals, early access to new drops, and expert training tips</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit">Subscribe</button>
            </form>
            <div className={styles.newsletterBenefits}>
              <span>✓ Exclusive Offers</span>
              <span>✓ Early Access</span>
              <span>✓ Training Tips</span>
              <span>✓ Community Events</span>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerMain}>
            <div className={styles.footerBrand}>
              <h3>CHAMPION<span>HUB</span></h3>
              <p>Your trusted partner for premium sports equipment. Empowering athletes worldwide since 2020.</p>
              <div className={styles.socialLinks}>
                <a href="#" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M18.9 0H1.1C.5 0 0 .5 0 1.1v17.8c0 .6.5 1.1 1.1 1.1h9.6v-7.7H8.1v-3h2.6V7c0-2.6 1.6-4 3.9-4 1.1 0 2.1.1 2.3.1v2.7h-1.6c-1.3 0-1.5.6-1.5 1.5v2h3l-.4 3h-2.6V20h5.1c.6 0 1.1-.5 1.1-1.1V1.1c0-.6-.5-1.1-1.1-1.1z"/>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 1.8c2.7 0 3 0 4.1.1 1 0 1.5.2 1.9.3.5.2.8.4 1.2.8.4.4.6.7.8 1.2.1.4.3.9.3 1.9.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.5-.3 1.9-.2.5-.4.8-.8 1.2-.4.4-.7.6-1.2.8-.4.1-.9.3-1.9.3-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.5-.2-1.9-.3-.5-.2-.8-.4-1.2-.8-.4-.4-.6-.7-.8-1.2-.1-.4-.3-.9-.3-1.9-.1-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c0-1 .2-1.5.3-1.9.2-.5.4-.8.8-1.2.4-.4.7-.6 1.2-.8.4-.1.9-.3 1.9-.3 1.1-.1 1.4-.1 4.1-.1zM10 0C7.3 0 6.9 0 5.8.1 4.7.2 4 .3 3.4.6c-.7.3-1.2.6-1.8 1.2C1 2.4.7 2.9.4 3.6.2 4.2 0 4.9 0 6 0 7.1 0 7.5 0 10.2s0 3.1.1 4.2c.1 1.1.3 1.8.6 2.4.3.7.6 1.2 1.2 1.8.6.6 1.1.9 1.8 1.2.6.2 1.3.4 2.4.5 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c1.1-.1 1.8-.3 2.4-.6.7-.3 1.2-.6 1.8-1.2.6-.6.9-1.1 1.2-1.8.2-.6.4-1.3.5-2.4.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.1-1.1-.3-1.8-.6-2.4-.3-.7-.6-1.2-1.2-1.8C17.6 1.3 17.1 1 16.4.7c-.6-.3-1.3-.5-2.4-.6C12.9 0 12.5 0 10 0zm0 4.9c-2.8 0-5.1 2.3-5.1 5.1s2.3 5.1 5.1 5.1 5.1-2.3 5.1-5.1-2.3-5.1-5.1-5.1zM10 13.3c-1.8 0-3.3-1.5-3.3-3.3S8.2 6.7 10 6.7s3.3 1.5 3.3 3.3-1.5 3.3-3.3 3.3zm6.5-8.7c0 .7-.5 1.2-1.2 1.2s-1.2-.5-1.2-1.2.5-1.2 1.2-1.2 1.2.5 1.2 1.2z"/>
                  </svg>
                </a>
                <a href="#" aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M6.29 18.25c7.55 0 11.67-6.25 11.67-11.67v-.53c.8-.59 1.49-1.3 2.04-2.13-.75.33-1.54.55-2.36.65a4.12 4.12 0 0 0 1.8-2.27c-.8.48-1.68.81-2.6 1a4.1 4.1 0 0 0-7 3.74 11.65 11.65 0 0 1-8.45-4.3 4.1 4.1 0 0 0 1.27 5.49C2.01 8.2 1.37 8.03.8 7.7v.05a4.1 4.1 0 0 0 3.3 4.03 4.1 4.1 0 0 1-1.86.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 0 16.4a11.62 11.62 0 0 0 6.29 1.84"/>
                  </svg>
                </a>
                <a href="#" aria-label="YouTube">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M19.6 4.7c-.2-1-.8-1.8-1.6-2-.3-.1-.7-.1-1.2-.2C15.2 2.2 13 2 10 2s-5.2.2-6.8.5c-.5 0-.9.1-1.2.2-.8.2-1.4 1-1.6 2C.2 5.5 0 6.6 0 8v4c0 1.4.2 2.5.4 3.3.2 1 .8 1.8 1.6 2 .3.1.7.1 1.2.2C4.8 17.8 7 18 10 18s5.2-.2 6.8-.5c.5 0 .9-.1 1.2-.2.8-.2 1.4-1 1.6-2 .2-.8.4-1.9.4-3.3V8c0-1.4-.2-2.5-.4-3.3zM8 13V7l5 3-5 3z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className={styles.footerLinks}>
              <div className={styles.footerCol}>
                <h4>Shop</h4>
                <Link href="/shop">All Products</Link>
                <Link href="/category/cricket">Cricket</Link>
                <Link href="/category/football">Football</Link>
                <Link href="/category/tennis">Tennis</Link>
                <Link href="/category/fitness">Fitness</Link>
                <Link href="/shop?filter=new">New Arrivals</Link>
                <Link href="/shop?filter=sale">Sale</Link>
              </div>

              <div className={styles.footerCol}>
                <h4>Sports</h4>
                <Link href="/category/running">Running</Link>
                <Link href="/category/swimming">Swimming</Link>
                <Link href="/category/cricket">Cricket</Link>
                <Link href="/category/football">Football</Link>
                <Link href="/category/tennis">Tennis</Link>
                <Link href="/category/fitness">Gym & Fitness</Link>
              </div>

              <div className={styles.footerCol}>
                <h4>Customer Service</h4>
                <Link href="/contact">Contact Us</Link>
                <Link href="/shipping">Shipping Info</Link>
                <Link href="/returns">Returns</Link>
                <Link href="/tracking">Track Order</Link>
                <Link href="/faq">FAQs</Link>
                <Link href="/size-guide">Size Guide</Link>
              </div>

              <div className={styles.footerCol}>
                <h4>Company</h4>
                <Link href="/about">About Us</Link>
                <Link href="/careers">Careers</Link>
                <Link href="/stores">Store Locator</Link>
                <Link href="/sustainability">Sustainability</Link>
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Service</Link>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.footerBottomLeft}>
              <p>&copy; 2024 ChampionHub. All rights reserved.</p>
              <div className={styles.footerBottomLinks}>
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/sitemap">Sitemap</Link>
              </div>
            </div>
            <div className={styles.paymentMethods}>
              <span>We Accept:</span>
              <div className={styles.paymentIcons}>
                <span>💳 Visa</span>
                <span>💳 Mastercard</span>
                <span>💳 UPI</span>
                <span>💳 PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
