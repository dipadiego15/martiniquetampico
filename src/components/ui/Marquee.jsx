import styles from './Marquee.module.css';

/** Cinta infinita: alterna palabras en bold y light separadas por una estrella. */
export default function Marquee({ items, variant = 'dark', size = 'md', reverse = false, speed = 40 }) {
  const row = (
    <div className={styles.row} aria-hidden="true">
      {items.map((item, i) => (
        <span key={item} className={styles.item}>
          <span className={i % 2 === 0 ? styles.bold : styles.light}>{item}</span>
          <span className={styles.star}>✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`${styles.marquee} ${styles[variant]} ${styles[size]}`}>
      <p className="sr-only">{items.join(', ')}</p>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`} style={{ animationDuration: `${speed}s` }}>
        {row}
        {row}
      </div>
    </div>
  );
}
