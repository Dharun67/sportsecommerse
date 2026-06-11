
'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import styles from './Header.module.css';

const megaMenuData = {
  men: {
    sections: [
      {
        title: "Cricket",
        items: ["Bats", "Balls", "Batting Gloves", "Batting Pads", "Helmets", "Kits", "Shoes"]
      },
      {
        title: "Football",
        items: ["Footballs", "Boots", "Shin Guards", "Jerseys", "Training Gear", "Goalkeeper Gloves"]
      },
      {
        title: "Running",
        items: ["Running Shoes", "Tracksuits", "Shorts", "T-Shirts", "Sports Watches", "Hydration Packs"]
      },
      {
        title: "Fitness",
        items: ["Dumbbells", "Resistance Bands", "Yoga Mats", "Gym Gloves", "Protein Shakers", "Gym Bags"]
      }
    ]
  },
  women: {
    sections: [
      {
        title: "Running",
        items: ["Running Shoes", "Sports Bras", "Leggings", "Tank Tops", "Jackets", "Running Shorts"]
      },
      {
        title: "Yoga & Fitness",
        items: ["Yoga Mats", "Yoga Pants", "Sports Bras", "Dumbbells", "Resistance Bands", "Fitness Trackers"]
      },
      {
        title: "Tennis",
        items: ["Tennis Rackets", "Tennis Balls", "Shoes", "Skirts", "Tops", "Wristbands"]
      },
      {
        title: "Swimming",
        items: ["Swimsuits", "Goggles", "Swim Caps", "Training Fins", "Pool Accessories"]
      }
    ]
  },
  sports: {
    sections: [
      {
        title: "Cricket",
        items: ["Bats", "Balls", "Protective Gear", "Kits", "Accessories"]
      },
      {
        title: "Football",
        items: ["Footballs", "Boots", "Training Equipment", "Jerseys", "Accessories"]
      },
      {
        title: "Tennis",
        items: ["Rackets", "Balls", "Shoes", "Bags", "Accessories"]
      },
      {
        title: "Badminton",
        items: ["Rackets", "Shuttlecocks", "Shoes", "Bags", "Nets"]
      },
      {
        title: "Basketball",
        items: ["Basketballs", "Shoes", "Jerseys", "Training Gear"]
      },
      {
        title: "Swimming",
        items: ["Swimwear", "Goggles", "Caps", "Training Aids"]
      }
    ]
  },
  brands: {
    sections: [
      {
        title: "Premium Brands",
        items: ["Nike", "Adidas", "Puma", "Under Armour", "New Balance", "Reebok"]
      },
      {
        title: "Specialist Brands",
        items: ["SG Cricket", "Yonex", "Cosco", "Nivia", "Vector X", "Spartan"]
      },
      {
        title: "Fitness Brands",
        items: ["Fitbit", "Garmin", "MyProtein", "Optimum Nutrition", "MuscleBlaze"]
      }
    ]
  }
};

type MenuKey = keyof typeof megaMenuData;

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetchUser();
    fetchCart();
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      setUser(data.user);
    } catch {}
  };

  const fetchCart = async () => {
    try {
      const res = await fetch('/api/cart');
      if (res.ok) {
        const data = await res.json();
        setCartCount(data.cart?.items?.length || 0);
      }
    } catch {}
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    window.location.href = '/';
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/shop?search=${searchTerm}`;
    }
  };

  // Open immediately on hover
  const openMenu = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMegaMenu(key);
  };

  // Delay close so the cursor can travel to the mega menu panel
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 120);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.topLeft}>
            <span>🚚 Free Shipping on Orders Above ₹999</span>
          </div>
          <div className={styles.topRight}>
            <Link href="/tracking">Track Order</Link>
            <Link href="/contact">Help</Link>
            <Link href="/stores">Store Locator</Link>
          </div>
        </div>
      </div>

      <div className={styles.mainHeader}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="4" fill="#FF6B00"/>
              <path d="M8 16L14 10L20 16L26 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 22L14 16L20 22L26 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>CHAMPION<strong>HUB</strong></span>
          </Link>

          <nav className={styles.nav}>
            {(['men', 'women', 'sports', 'brands'] as MenuKey[]).map((key) => (
              <div
                key={key}
                className={`${styles.navItem} ${activeMegaMenu === key ? styles.navItemActive : ''}`}
                onMouseEnter={() => openMenu(key)}
                onMouseLeave={scheduleClose}
              >
                <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={activeMegaMenu === key ? styles.chevronUp : ''}
                >
                  <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            ))}

            <Link href="/shop?filter=sale" className={styles.saleLink}>Sale</Link>
            <Link href="/shop?filter=new">New Arrivals</Link>
          </nav>

          <form className={styles.searchBar} onSubmit={handleSearch}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14zM17 17l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              placeholder="Search for products, brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>

          <div className={styles.actions}>
            {user ? (
              <div className={styles.userMenu}>
                <button className={styles.userBtn}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 18a7 7 0 1 1 14 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>{user.name}</span>
                </button>
                <div className={styles.dropdown}>
                  <Link href="/account">My Account</Link>
                  <Link href="/orders">My Orders</Link>
                  <Link href="/wishlist">Wishlist</Link>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              </div>
            ) : (
              <Link href="/login" className={styles.loginBtn}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 18a7 7 0 1 1 14 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Login
              </Link>
            )}

            <Link href="/wishlist" className={styles.iconBtn}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 19l-7-7c-2-2-2-5 0-7s5-2 7 0c2-2 5-2 7 0s2 5 0 7l-7 7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            <Link href="/cart" className={styles.cartBtn}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M1 1h3l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L22 6H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="8" cy="20" r="1" fill="currentColor"/>
                <circle cx="18" cy="20" r="1" fill="currentColor"/>
              </svg>
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>

      {/* Mega Menu Panel */}
      {activeMegaMenu && (
        <div
          className={styles.megaMenu}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className={styles.container}>
            <div className={styles.megaMenuContent}>
              {megaMenuData[activeMegaMenu].sections.map((section, idx) => (
                <div key={idx} className={styles.megaMenuSection}>
                  <h4>{section.title}</h4>
                  <ul>
                    {section.items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <Link
                          href={`/shop?category=${section.title.toLowerCase()}&subcategory=${item.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => setActiveMegaMenu(null)}
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
