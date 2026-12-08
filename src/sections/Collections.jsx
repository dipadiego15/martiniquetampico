import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { COLLECTIONS } from '@/data/catalog';
import { whatsappUrl } from '@/lib/whatsapp';
import Photo from '@/components/ui/Photo';
import Reveal from '@/components/ui/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import styles from './Collections.module.css';

export default function Collections() {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });

  const onMove = (e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <section id="colecciones" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.head}>
          <div>
            <SectionLabel index="03">Colecciones</SectionLabel>
            <Reveal as="h2" className={styles.title}>
              Piezas para
              <br />
              <b>cada</b> ocasión
            </Reveal>
          </div>
          <Reveal as="p" className={styles.intro} delay={0.1}>
            Vestidos, blusas, bolsas y accesorios. Pregúntanos por tallas, colores y nuevas llegadas: cada semana hay
            drop nuevo.
          </Reveal>
        </header>

        <ul className={styles.list} onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
          {COLLECTIONS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.05}>
              <a
                href={whatsappUrl(`¡Hola Martinique! Me interesa ver lo nuevo en ${c.title.toLowerCase()} ✨`)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.row}
                onPointerEnter={() => setActive(i)}
              >
                <em className={styles.index}>0{i + 1}</em>
                <span className={styles.thumb}>
                  <Photo name={c.image} alt="" position="top" />
                </span>
                <span className={styles.name}>{c.title}</span>
                <span className={styles.detail}>{c.detail}</span>
                <span className={styles.arrow}>
                  <ArrowUpRightIcon width={16} height={16} />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Vista previa flotante (solo con puntero fino) */}
      <motion.div className={styles.preview} style={{ x: sx, y: sy }} aria-hidden="true">
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={COLLECTIONS[active].image}
              className={styles.previewInner}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Photo name={COLLECTIONS[active].image} position="top" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
