import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { whatsappUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from './Icons';
import styles from './WhatsAppFloat.module.css';

/** Botón flotante de WhatsApp con burbuja de bienvenida. */
export default function WhatsAppFloat() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setBubble(true), 4500);
    const hide = setTimeout(() => setBubble(false), 13000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className={styles.wrap}>
      <AnimatePresence>
        {bubble && (
          <motion.div
            className={styles.bubble}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className={styles.dismiss} onClick={() => setBubble(false)} aria-label="Cerrar mensaje">
              ×
            </button>
            <strong>¿Te enamoraste de un look?</strong>
            <span>Escríbenos y te lo apartamos ✨</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
        aria-label="Escríbenos por WhatsApp"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 2.2, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        <span className={styles.ring} />
        <WhatsAppIcon width={28} height={28} />
      </motion.a>
    </div>
  );
}
