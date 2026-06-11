import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <h1>About ChampionHub</h1>
          <p>Your trusted partner for premium sports equipment</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Our Story</h2>
            <p>Founded in 2020, ChampionHub has been dedicated to providing athletes of all levels with premium sports equipment from the world's leading brands. We believe that everyone deserves access to high-quality gear that helps them perform at their best.</p>
          </section>

          <section className={styles.section}>
            <h2>Our Mission</h2>
            <p>To empower athletes worldwide by providing authentic, high-quality sports equipment and exceptional customer service. We're committed to making professional-grade gear accessible to everyone.</p>
          </section>

          <section className={styles.section}>
            <h2>Our Vision</h2>
            <p>To become the most trusted online destination for sports equipment in India, known for our authentic products, competitive prices, and outstanding customer experience.</p>
          </section>

          <section className={styles.section}>
            <h2>Why Choose Us?</h2>
            <div className={styles.features}>
              <div className={styles.feature}>
                <h3>✓ 100% Authentic Products</h3>
                <p>All products are sourced directly from authorized distributors</p>
              </div>
              <div className={styles.feature}>
                <h3>✓ Fast Delivery</h3>
                <p>Quick dispatch and reliable shipping across India</p>
              </div>
              <div className={styles.feature}>
                <h3>✓ Easy Returns</h3>
                <p>30-day hassle-free return policy</p>
              </div>
              <div className={styles.feature}>
                <h3>✓ Expert Support</h3>
                <p>Dedicated customer service team to help you</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
