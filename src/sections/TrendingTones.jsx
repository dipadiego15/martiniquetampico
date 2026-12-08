import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TRENDING_TONES } from '@/data/catalog';
import { img } from '@/data/images';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './TrendingTones.module.css';

export default function TrendingTones() {
  const [active, setActive] = useState(TRENDING_TONES[1].id);

  return (
    <section id="tonos" className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="New collection"
          title="Trending tones"
          script="satín que se siente"
          text="Tres tonos, una misma actitud. Blusas de satín y lamé con detalles joya que elevan cualquier outfit, de día o de noche."
        />

        <div className={styles.panels} role="tablist" aria-label="Tonos de temporada">
          {TRENDING_TONES.map((tone, i) => {
            const isActive = active === tone.id;
            return (
              <motion.button
                key={tone.id}
                role="tab"
                aria-selected={isActive}
                className={`${styles.panel} ${isActive ? styles.active : ''}`}
                onClick={() => setActive(tone.id)}
                onMouseEnter={() => setActive(tone.id)}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ '--tone': tone.color }}
              >
                <img src={img(tone.image)} alt={`Modelo con blusa ${tone.name}`} className={styles.photo} loading="lazy" />
                <img src={img(tone.product)} alt="" className={styles.productBg} loading="lazy" />
                <span className={styles.shade} />
                <span className={styles.number}>0{i + 1}</span>

                <span className={styles.info}>
                  <span className={styles.swatch} />
                  <span className={styles.name}>{tone.name}</span>
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        className={styles.note}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      >
                        {tone.note}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>

                <AnimatePresence>
                  {isActive && (
                    <motion.img
                      src={img(tone.image)}
                      alt=""
                      className={styles.product}
                      initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
                      animate={{ opacity: 1, scale: 1, rotate: 4 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
