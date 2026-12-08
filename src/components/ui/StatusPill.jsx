import { useStoreStatus } from '@/hooks/useStoreStatus';
import styles from './StatusPill.module.css';

/** Indicador en vivo: Abierto / Cerrado (hora de Tampico). */
export default function StatusPill({ tone = 'light', compact = false }) {
  const status = useStoreStatus();
  return (
    <span
      className={`${styles.pill} ${styles[tone]} ${status.open ? styles.open : ''} ${compact ? styles.compact : ''}`}
    >
      <span className={styles.dot} />
      <strong>{status.label}</strong>
      <span className={styles.detail}>· {status.detail}</span>
    </span>
  );
}
