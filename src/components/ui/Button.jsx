import styles from './Button.module.css';

/**
 * Botón píldora.
 * variant: 'dark' | 'light' | 'outline' | 'outline-light' | 'wine'
 * size: 'md' | 'sm'
 */
export default function Button({ href, variant = 'dark', size = 'md', icon, children, external, className = '', ...props }) {
  const Tag = href ? 'a' : 'button';
  const linkProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Tag href={href} className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`} {...linkProps} {...props}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </Tag>
  );
}
