import styles from './page.module.css';

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}><h1>Terms of Service</h1><p>Last updated: January 2025</p></div>
      <div className={styles.container}>
        <div className={styles.content}>
          <section><h2>1. Acceptance of Terms</h2><p>By accessing or using ChampionHub, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p></section>
          <section><h2>2. Use of the Platform</h2><p>You may use our platform for lawful purposes only. You must not misuse the platform, attempt to gain unauthorised access, or engage in any activity that disrupts our services.</p></section>
          <section><h2>3. Orders & Payments</h2><p>All orders are subject to acceptance and availability. Prices are in Indian Rupees (₹) and inclusive of applicable taxes. We reserve the right to cancel any order at our discretion.</p></section>
          <section><h2>4. Returns & Refunds</h2><p>We offer a 30-day return policy on most items. Products must be unused and in original packaging. Please visit our <a href="/returns">Returns page</a> for full details.</p></section>
          <section><h2>5. Intellectual Property</h2><p>All content on ChampionHub, including text, images, and logos, is owned by ChampionHub and protected by applicable intellectual property laws.</p></section>
          <section><h2>6. Limitation of Liability</h2><p>ChampionHub is not liable for any indirect, incidental, or consequential damages arising from your use of our platform or products purchased.</p></section>
          <section><h2>7. Contact</h2><p>For any questions about these terms, contact us at <a href="mailto:legal@championhub.in">legal@championhub.in</a></p></section>
        </div>
      </div>
    </div>
  );
}
