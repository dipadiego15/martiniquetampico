import { motion } from 'motion/react';
import { whatsappUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from './Icons';
import styles from './WhatsAppFloat.module.css';

/** Botón flotante de WhatsApp. */
export default function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="Escríbenos por WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <WhatsAppIcon width={22} height={22} />
      <span className={styles.tooltip}>¿Te apartamos un look?</span>
    </motion.a>
  );
}
