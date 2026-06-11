import styles from './page.module.css';

const stores = [
  { city: 'Mumbai', address: '12 Marine Drive, Churchgate, Mumbai 400020', phone: '+91 22 4001 2000', hours: 'Mon–Sat: 10am–9pm, Sun: 11am–7pm' },
  { city: 'Delhi', address: '34 Connaught Place, New Delhi 110001', phone: '+91 11 4001 3000', hours: 'Mon–Sat: 10am–9pm, Sun: 11am–7pm' },
  { city: 'Bengaluru', address: '56 MG Road, Bengaluru 560001', phone: '+91 80 4001 4000', hours: 'Mon–Sat: 10am–9pm, Sun: 11am–7pm' },
  { city: 'Chennai', address: '78 Anna Salai, Chennai 600002', phone: '+91 44 4001 5000', hours: 'Mon–Sat: 10am–9pm, Sun: 11am–7pm' },
  { city: 'Hyderabad', address: '90 Banjara Hills, Hyderabad 500034', phone: '+91 40 4001 6000', hours: 'Mon–Sat: 10am–9pm, Sun: 11am–7pm' },
  { city: 'Kolkata', address: '102 Park Street, Kolkata 700016', phone: '+91 33 4001 7000', hours: 'Mon–Sat: 10am–9pm, Sun: 11am–7pm' },
];

export default function StoresPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Store Locator</h1>
        <p>Find a ChampionHub near you</p>
      </div>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stores.map((store) => (
            <div key={store.city} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.icon}>📍</span>
                <h3>{store.city}</h3>
              </div>
              <p className={styles.address}>{store.address}</p>
              <p className={styles.phone}>{store.phone}</p>
              <p className={styles.hours}>{store.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
