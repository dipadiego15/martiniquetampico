import { SparkleIcon } from './Icons';
import styles from './Marquee.module.css';

/** Cinta de texto infinita. */
export default function Marquee({ items, tone = 'dark', reverse = false }) {
  const row = (
    <div className={styles.row} aria-hidden="true">
      {items.map((item) => (
        <span key={item} className={styles.item}>
          {item}
          <SparkleIcon width={14} height={14} className={styles.star} />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`${styles.marquee} ${styles[tone]}`}>
      <p className="sr-only">{items.join(' · ')}</p>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {row}
        {row}
      </div>
    </div>
  );
}
