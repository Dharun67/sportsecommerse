import Link from 'next/link';
import styles from './page.module.css';

const jobs = [
  { title: 'Senior Frontend Developer', dept: 'Engineering', location: 'Bengaluru / Remote', type: 'Full-time' },
  { title: 'Sports Product Manager', dept: 'Product', location: 'Mumbai', type: 'Full-time' },
  { title: 'Digital Marketing Specialist', dept: 'Marketing', location: 'Delhi / Remote', type: 'Full-time' },
  { title: 'Customer Success Executive', dept: 'Support', location: 'Hyderabad', type: 'Full-time' },
  { title: 'Warehouse & Logistics Associate', dept: 'Operations', location: 'Chennai', type: 'Full-time' },
];

export default function CareersPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Careers at ChampionHub</h1>
        <p>Join us in empowering athletes worldwide</p>
      </div>
      <div className={styles.container}>
        <div className={styles.intro}>
          <h2>Be Part of the Team</h2>
          <p>We're a passionate team building India's best sports commerce platform. We value ambition, teamwork, and a love for sport. If that sounds like you, we'd love to hear from you.</p>
        </div>

        <h3 className={styles.subheading}>Open Positions</h3>
        <div className={styles.jobs}>
          {jobs.map((job) => (
            <div key={job.title} className={styles.jobCard}>
              <div className={styles.jobInfo}>
                <h4>{job.title}</h4>
                <div className={styles.tags}>
                  <span>{job.dept}</span>
                  <span>{job.location}</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <Link href="/contact" className={styles.applyBtn}>Apply Now</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
