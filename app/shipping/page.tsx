import styles from '../about/page.module.css';

export default function ShippingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <h1>Shipping Policy</h1>
          <p>Fast and reliable delivery across India</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Shipping Methods</h2>
            <p><strong>Standard Delivery:</strong> 5-7 business days</p>
            <p><strong>Express Delivery:</strong> 2-3 business days (Metro cities only)</p>
            <p><strong>Same Day Delivery:</strong> Available in select areas</p>
          </section>

          <section className={styles.section}>
            <h2>Shipping Charges</h2>
            <p>• Free shipping on orders above ₹999</p>
            <p>• Standard delivery: ₹50</p>
            <p>• Express delivery: ₹150</p>
          </section>

          <section className={styles.section}>
            <h2>Order Processing</h2>
            <p>Orders are processed within 24 hours. You will receive a confirmation email with tracking details once your order is shipped.</p>
          </section>

          <section className={styles.section}>
            <h2>Delivery Areas</h2>
            <p>We deliver to all major cities and towns across India. Remote areas may take additional 2-3 days.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
