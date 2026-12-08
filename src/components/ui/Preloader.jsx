import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Logo from './Logo';
import styles from './Preloader.module.css';

/** Cortina de entrada con el logo (solo en la primera carga de la sesión). */
export default function Preloader() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('mq-intro'));

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('mq-intro', '1');
    const t = setTimeout(() => setVisible(false), 1900);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.preloader}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className={styles.logo}
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
          >
            <Logo variant="light" />
          </motion.div>
          <motion.span
            className={styles.line}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
