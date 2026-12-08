import { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLockBody } from '@/hooks/useLockBody';
import { img } from '@/data/images';
import { ChevronIcon, CloseIcon } from './Icons';
import styles from './Lightbox.module.css';

/** Visor de imágenes a pantalla completa con teclado (← → Esc). */
export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null;
  useLockBody(open);

  const go = useCallback(
    (dir) => onChange((index + dir + items.length) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go, onClose]);

  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button className={styles.close} onClick={onClose} aria-label="Cerrar">
            <CloseIcon width={26} height={26} />
          </button>
          <button
            className={`${styles.nav} ${styles.prev}`}
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Anterior"
          >
            <ChevronIcon width={28} height={28} />
          </button>

          <motion.figure
            key={item.image}
            className={styles.figure}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={img(item.image)} alt={item.title} />
            <figcaption>
              <span className="script">{item.title}</span>
              {item.caption}
            </figcaption>
          </motion.figure>

          <button
            className={`${styles.nav} ${styles.next}`}
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Siguiente"
          >
            <ChevronIcon width={28} height={28} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
