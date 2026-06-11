'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How do I place an order?',
      answer: 'Browse our products, add items to your cart, proceed to checkout, fill in your shipping details, and complete the payment.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept Credit/Debit Cards, UPI, Net Banking, and Cash on Delivery for eligible orders.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Standard delivery takes 5-7 business days. Express delivery is available for metro cities within 2-3 days.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy. Products must be unused and in original packaging with tags attached.'
    },
    {
      question: 'Are the products authentic?',
      answer: 'Yes, all our products are 100% authentic and sourced directly from authorized distributors.'
    },
    {
      question: 'How can I track my order?',
      answer: 'You will receive a tracking link via email and SMS once your order is shipped. You can also track from "My Orders" section.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently, we only ship within India. International shipping will be available soon.'
    },
    {
      question: 'How can I contact customer support?',
      answer: 'You can reach us via email at support@championhub.com or call us at +91 1800-123-4567.'
    }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={`${styles.question} ${openIndex === index ? styles.active : ''}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {openIndex === index && (
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
