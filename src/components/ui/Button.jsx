import styles from './Button.module.css';

/**
 * Botón/enlace con variantes de marca.
 * variant: 'dark' | 'light' | 'outline' | 'gold' | 'whatsapp'
 */
export default function Button({ href, variant = 'dark', icon, children, className = '', external, ...props }) {
  const Tag = href ? 'a' : 'button';
  const linkProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Tag href={href} className={`${styles.btn} ${styles[variant]} ${className}`} {...linkProps} {...props}>
      <span className={styles.label}>{children}</span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </Tag>
  );
}
