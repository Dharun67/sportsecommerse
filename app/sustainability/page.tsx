import styles from './page.module.css';

export default function SustainabilityPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Our Sustainability Promise</h1>
        <p>Sport and planet — together, not apart</p>
      </div>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.icon}>♻️</span>
            <h3>Eco-Friendly Packaging</h3>
            <p>All our packaging is made from 100% recycled materials and is fully biodegradable. We've eliminated single-use plastics across our supply chain.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.icon}>🌱</span>
            <h3>Carbon Neutral Shipping</h3>
            <p>We offset 100% of our shipping emissions through verified carbon credit programs and partner with green logistics providers.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.icon}>🤝</span>
            <h3>Ethical Sourcing</h3>
            <p>We only partner with brands and manufacturers that meet our strict ethical sourcing standards — fair wages, safe conditions, no child labour.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.icon}>🏆</span>
            <h3>Community Impact</h3>
            <p>1% of every sale goes into our ChampionHub Foundation — providing sports equipment to underprivileged children across India.</p>
          </div>
        </div>
        <div className={styles.quote}>
          <blockquote>"We believe sport has the power to change lives. Our mission is to make sure doing that doesn't cost the earth."</blockquote>
          <cite>— ChampionHub Team</cite>
        </div>
      </div>
    </div>
  );
}
