import { img } from '@/data/images';
import styles from './Photo.module.css';

/**
 * Foto con tratamiento editorial: filtro de color suave + grano fino
 * (unifica el look y disimula la compresión de las fotos originales).
 * shape: 'rect' | 'arch' | 'circle' | 'pill'
 */
export default function Photo({ name, alt = '', shape = 'rect', frame = false, position, className = '', eager, ...props }) {
  return (
    <div className={`${styles.photo} ${styles[shape]} ${frame ? styles.frame : ''} ${className}`} {...props}>
      <img
        src={img(name)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
