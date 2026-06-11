import Link from 'next/link';
import styles from './page.module.css';

const links = [
  {
    heading: 'Shop',
    items: [
      { label: 'All Products', href: '/shop' },
      { label: 'Cricket', href: '/category/cricket' },
      { label: 'Football', href: '/category/football' },
      { label: 'Tennis', href: '/category/tennis' },
      { label: 'Fitness', href: '/category/fitness' },
      { label: 'Running', href: '/category/running' },
      { label: 'Swimming', href: '/category/swimming' },
      { label: 'New Arrivals', href: '/shop?filter=new' },
      { label: 'Sale', href: '/shop?filter=sale' },
    ],
  },
  {
    heading: 'Account',
    items: [
      { label: 'Login', href: '/login' },
      { label: 'Sign Up', href: '/signup' },
      { label: 'My Account', href: '/account' },
      { label: 'My Orders', href: '/orders' },
      { label: 'Wishlist', href: '/wishlist' },
      { label: 'Cart', href: '/cart' },
    ],
  },
  {
    heading: 'Customer Service',
    items: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Shipping Info', href: '/shipping' },
      { label: 'Returns & Refunds', href: '/returns' },
      { label: 'Track Order', href: '/tracking' },
      { label: 'Size Guide', href: '/size-guide' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Store Locator', href: '/stores' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Sitemap</h1>
        <p>All pages on ChampionHub</p>
      </div>
      <div className={styles.container}>
        <div className={styles.grid}>
          {links.map((section) => (
            <div key={section.heading} className={styles.section}>
              <h2>{section.heading}</h2>
              <ul>
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
