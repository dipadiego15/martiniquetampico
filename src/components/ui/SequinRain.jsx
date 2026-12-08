import { useMemo } from 'react';
import styles from './SequinRain.module.css';

/**
 * Cortina de lentejuelas animada (inspirada en la campaña Holiday).
 * Puramente decorativa, generada con CSS.
 */
export default function SequinRain({ strands = 22, className = '' }) {
  const items = useMemo(
    () =>
      Array.from({ length: strands }, (_, i) => {
        // Pseudoaleatorio determinista para que el render sea estable.
        const r = (n) => ((Math.sin((i + 1) * n) + 1) / 2);
        return {
          left: `${(i / strands) * 100 + r(3.1) * 3}%`,
          height: `${30 + r(7.7) * 55}%`,
          delay: `${-r(5.3) * 6}s`,
          duration: `${5 + r(2.9) * 4}s`,
          size: 3 + Math.round(r(9.1) * 3),
        };
      }),
    [strands],
  );

  return (
    <div className={`${styles.rain} ${className}`} aria-hidden="true">
      {items.map((s, i) => (
        <span
          key={i}
          className={styles.strand}
          style={{
            left: s.left,
            height: s.height,
            animationDelay: s.delay,
            animationDuration: s.duration,
            '--dot': `${s.size}px`,
          }}
        />
      ))}
    </div>
  );
}
