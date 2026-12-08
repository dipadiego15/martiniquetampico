import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PALETTE } from '@/data/catalog';
import { img } from '@/data/images';
import Reveal from '@/components/ui/Reveal';
import styles from './ColorStory.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function ColorStory() {
  const [active, setActive] = useState(PALETTE[0]);

  return (
    <motion.section
      className={`section ${styles.section}`}
      animate={{ backgroundColor: active.hex, color: active.ink }}
      transition={{ duration: 0.8, ease }}
      aria-labelledby="color-story-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal as="span" className={`eyebrow ${styles.eyebrow}`}>
            Color story
          </Reveal>
          <Reveal as="h2" id="color-story-title" className={styles.title} delay={0.08}>
            Los tonos que <em>visten</em> la temporada
          </Reveal>
          <Reveal as="p" className={styles.text} delay={0.16}>
            Inspirados en nuestras campañas: neutros cálidos, satín profundo y brillo dorado. Toca un color y descubre
            cómo se lleva.
          </Reveal>

          <ul className={styles.chips}>
            {PALETTE.map((c) => (
              <li key={c.id}>
                <button
                  className={`${styles.chip} ${active.id === c.id ? styles.chipActive : ''}`}
                  onClick={() => setActive(c)}
                  onMouseEnter={() => setActive(c)}
                  aria-pressed={active.id === c.id}
                >
                  <span className={styles.chipColor} style={{ background: c.hex }} />
                  <span className={styles.chipLabel}>
                    <strong>{c.name}</strong>
                    <small>{c.hex}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cardWrap}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.figure
              key={active.id}
              className={styles.card}
              initial={{ opacity: 0, rotate: 6, y: 40 }}
              animate={{ opacity: 1, rotate: -2, y: 0 }}
              exit={{ opacity: 0, rotate: -10, y: -30 }}
              transition={{ duration: 0.7, ease }}
            >
              <img src={img(active.image)} alt={`Look en tono ${active.name}`} />
              <figcaption>
                <strong>{active.name.toUpperCase()}</strong>
                <span>{active.hex}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
