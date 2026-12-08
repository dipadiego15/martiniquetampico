import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LOOKS } from '@/data/catalog';
import { img } from '@/data/images';
import { lookMessage, whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/Icons';
import styles from './LookBuilder.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function LookBuilder() {
  const [index, setIndex] = useState(0);
  const look = LOOKS[index];

  return (
    <motion.section
      id="looks"
      className={`section ${styles.section}`}
      animate={{ backgroundColor: look.accent }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="container">
        <SectionHeading
          tone="light"
          eyebrow="Outfit builder"
          title="Arma tu look"
          script="pieza por pieza"
          text="Elige un mood y descubre cómo combinarlo. Te lo apartamos por WhatsApp en tu talla."
        />

        <div className={styles.tabs} role="tablist" aria-label="Looks">
          {LOOKS.map((l, i) => (
            <button
              key={l.id}
              role="tab"
              aria-selected={i === index}
              className={`${styles.tab} ${i === index ? styles.tabActive : ''}`}
              onClick={() => setIndex(i)}
            >
              {i === index && <motion.span layoutId="look-pill" className={styles.pill} transition={{ duration: 0.5, ease }} />}
              <span className={styles.tabLabel}>{l.name}</span>
            </button>
          ))}
        </div>

        <div className={styles.stage}>
          <div className={styles.heroWrap}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={look.hero}
                src={img(look.hero)}
                alt={`Look ${look.name}`}
                className={styles.hero}
                initial={{ opacity: 0, scale: 1.08, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.9, ease }}
              />
            </AnimatePresence>
            <span className={styles.heroTag}>{look.mood}</span>
          </div>

          <div className={styles.details}>
            <AnimatePresence mode="wait">
              <motion.div
                key={look.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease }}
                className={styles.copy}
              >
                <span className={styles.count}>
                  Look 0{index + 1} / 0{LOOKS.length}
                </span>
                <h3 className={styles.name}>
                  {look.name}
                </h3>
                <p className={styles.desc}>{look.description}</p>

                <ul className={styles.pieces}>
                  {look.pieces.map((p, i) => (
                    <motion.li
                      key={p.image}
                      initial={{ opacity: 0, y: 20, rotate: i % 2 ? 3 : -3 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease }}
                    >
                      <img src={img(p.image)} alt={p.name} loading="lazy" />
                      <span>{p.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <Button
              href={whatsappUrl(lookMessage(look.name))}
              external
              variant="light"
              icon={<WhatsAppIcon width={18} height={18} />}
            >
              Pedir este look
            </Button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
