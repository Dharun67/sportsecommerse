'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate send (replace with real email API if needed)
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    setSending(false);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Contact Us</h1>
        <p>We're here to help — get in touch with our team</p>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Info column */}
          <div className={styles.info}>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>📧</span>
              <div>
                <h3>Email</h3>
                <p><a href="mailto:support@championhub.in">support@championhub.in</a></p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>📞</span>
              <div>
                <h3>Phone</h3>
                <p><a href="tel:+911800123456">+91 1800-123-4567</a></p>
                <small>Mon–Sat, 9 AM – 6 PM IST</small>
              </div>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>📍</span>
              <div>
                <h3>Address</h3>
                <p>ChampionHub Sports Pvt. Ltd.<br />123 Sports Complex, Andheri East<br />Mumbai, Maharashtra 400069</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>🕒</span>
              <div>
                <h3>Business Hours</h3>
                <p>Monday – Saturday: 9:00 AM – 6:00 PM<br />Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className={styles.formBox}>
            {sent ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>✓</span>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className={styles.resetBtn}>Send Another</button>
              </div>
            ) : (
              <>
                <h2>Send Us a Message</h2>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label>Your Name</label>
                      <input
                        type="text"
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label>Email Address</label>
                      <input
                        type="email"
                        placeholder="rahul@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label>Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="order">Order Enquiry</option>
                      <option value="return">Return / Refund</option>
                      <option value="product">Product Information</option>
                      <option value="payment">Payment Issue</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label>Message</label>
                    <textarea
                      placeholder="Describe your issue or question..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className={styles.submitBtn} disabled={sending}>
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
