import styles from './page.module.css';

const shoeSizes = [
  { uk: '6', eu: '39', us: '7', cm: '24.5' },
  { uk: '7', eu: '40', us: '8', cm: '25.4' },
  { uk: '8', eu: '41', us: '9', cm: '26.2' },
  { uk: '9', eu: '42', us: '10', cm: '27.0' },
  { uk: '10', eu: '43', us: '11', cm: '27.9' },
  { uk: '11', eu: '44', us: '12', cm: '28.6' },
];

const apparelSizes = [
  { size: 'XS', chest: '32–34"', waist: '26–28"', hip: '34–36"' },
  { size: 'S', chest: '35–37"', waist: '29–31"', hip: '37–39"' },
  { size: 'M', chest: '38–40"', waist: '32–34"', hip: '40–42"' },
  { size: 'L', chest: '41–43"', waist: '35–37"', hip: '43–45"' },
  { size: 'XL', chest: '44–46"', waist: '38–40"', hip: '46–48"' },
  { size: 'XXL', chest: '47–49"', waist: '41–43"', hip: '49–51"' },
];

export default function SizeGuidePage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Size Guide</h1>
        <p>Find your perfect fit</p>
      </div>
      <div className={styles.container}>
        <section className={styles.section}>
          <h2>Footwear Sizes</h2>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>UK</th><th>EU</th><th>US</th><th>CM</th>
                </tr>
              </thead>
              <tbody>
                {shoeSizes.map((row) => (
                  <tr key={row.uk}>
                    <td>{row.uk}</td><td>{row.eu}</td><td>{row.us}</td><td>{row.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Apparel Sizes</h2>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Size</th><th>Chest</th><th>Waist</th><th>Hip</th>
                </tr>
              </thead>
              <tbody>
                {apparelSizes.map((row) => (
                  <tr key={row.size}>
                    <td><strong>{row.size}</strong></td><td>{row.chest}</td><td>{row.waist}</td><td>{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className={styles.tip}>
          <strong>Tip:</strong> If you're between sizes, we recommend going up one size for a comfortable fit during sport activities.
        </div>
      </div>
    </div>
  );
}
