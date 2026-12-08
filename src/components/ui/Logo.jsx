import { img } from '@/data/images';
import styles from './Logo.module.css';

/** Logo oficial. variant="light" lo invierte para fondos oscuros. */
export default function Logo({ variant = 'dark', className = '', ...props }) {
  return (
    <img
      src={img('logo')}
      alt="Martinique Boutique"
      width="1111"
      height="292"
      className={`${styles.logo} ${variant === 'light' ? styles.light : ''} ${className}`}
      {...props}
    />
  );
}
