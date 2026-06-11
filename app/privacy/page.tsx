import styles from '../about/page.module.css';

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <h1>Privacy Policy</h1>
          <p>How we protect your data</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Information We Collect</h2>
            <p>We collect information you provide directly to us, including name, email address, phone number, shipping address, and payment information when you make a purchase.</p>
          </section>

          <section className={styles.section}>
            <h2>How We Use Your Information</h2>
            <p>• To process and fulfill your orders</p>
            <p>• To communicate with you about your orders</p>
            <p>• To send promotional emails (with your consent)</p>
            <p>• To improve our services</p>
          </section>

          <section className={styles.section}>
            <h2>Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information. All payment information is encrypted and processed securely.</p>
          </section>

          <section className={styles.section}>
            <h2>Third-Party Sharing</h2>
            <p>We do not sell or rent your personal information to third parties. We may share data with service providers who help us operate our business (payment processors, shipping partners).</p>
          </section>

          <section className={styles.section}>
            <h2>Your Rights</h2>
            <p>You have the right to access, update, or delete your personal information. Contact us at privacy@championhub.com for any privacy-related concerns.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
