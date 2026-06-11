'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../login/page.module.css';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.formBox}>
          {sent ? (
            <>
              <h1>Check Your Email</h1>
              <p className={styles.subtitle}>
                We've sent a password reset link to <strong>{email}</strong>.
                Check your inbox and follow the instructions.
              </p>
              <Link href="/login" className={styles.submitBtn} style={{ display: 'block', textAlign: 'center', marginTop: 24 }}>
                Back to Login
              </Link>
            </>
          ) : (
            <>
              <h1>Forgot Password</h1>
              <p className={styles.subtitle}>Enter your email address and we'll send you a reset link.</p>
              <form onSubmit={handleSubmit}>
                <div className={styles.field}>
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
              <p className={styles.footer}>
                Remember your password? <Link href="/login">Login</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
