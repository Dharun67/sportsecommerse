import styles from '../about/page.module.css';

export default function ReturnsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <h1>Return & Refund Policy</h1>
          <p>30-day hassle-free returns</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Return Policy</h2>
            <p>We offer a 30-day return policy from the date of delivery. Products must be unused, in original condition with all tags and packaging intact.</p>
          </section>

          <section className={styles.section}>
            <h2>How to Return</h2>
            <p>1. Go to "My Orders" and select the order</p>
            <p>2. Click on "Return Item"</p>
            <p>3. Select reason for return</p>
            <p>4. Our team will arrange a pickup</p>
          </section>

          <section className={styles.section}>
            <h2>Refund Process</h2>
            <p>Refunds are processed within 7-10 business days after the product is received and inspected. The amount will be credited to your original payment method.</p>
          </section>

          <section className={styles.section}>
            <h2>Non-Returnable Items</h2>
            <p>• Items marked as "Final Sale"</p>
            <p>• Personalized products</p>
            <p>• Used or damaged items</p>
          </section>
        </div>
      </div>
    </div>
  );
}
