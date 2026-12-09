import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LOOKS } from '@/data/catalog';
import { lookMessage, whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import SectionLabel from '@/components/ui/SectionLabel';
import { ChevronIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './LookBuilder.module.css';

const ease = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, '0');

export default function LookBuilder() {
  const [index, setIndex] = useState(0);
  const tabsRef = useRef(null);
  const look = LOOKS[index];

  const go = (dir) => setIndex((i) => (i + dir + LOOKS.length) % LOOKS.length);

  // Mantiene la pestaña activa centrada en la barra deslizable (móvil)
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.children[index];
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [index]);

  return (
    <section id="arma-tu-look" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.panel}>
          <header className={styles.head}>
            <div className={styles.headText}>
              <SectionLabel index="04">Outfit builder</SectionLabel>
              <h2 className={styles.title}>
                Arma tu <b>look</b>
              </h2>
            </div>
            <div className={styles.tabs} role="tablist" aria-label="Looks" ref={tabsRef}>
              {LOOKS.map((l, i) => (
                <button
                  key={l.id}
                  role="tab"
                  aria-selected={i === index}
                  className={`${styles.tab} ${i === index ? styles.tabActive : ''}`}
                  onClick={() => setIndex(i)}
                >
                  {i === index && <motion.span layoutId="builder-pill" className={styles.pill} transition={{ duration: 0.45, ease }} />}
                  <span className={styles.tabLabel}>{l.name}</span>
                </button>
              ))}
            </div>
          </header>

          <div className={styles.body}>
            <div className={styles.heroWrap}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={look.hero}
                  className={styles.hero}
                  initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) go(1);
                    else if (info.offset.x > 60) go(-1);
                  }}
                >
                  <Photo name={look.hero} shape="arch" alt={`Look ${look.name}`} position="top" draggable={false} />
                </motion.div>
              </AnimatePresence>

              <span className={styles.tag}>{look.tag}</span>
              <span className={styles.counter}>
                <b>{pad(index + 1)}</b> / {pad(LOOKS.length)}
              </span>

              <div className={styles.arrows}>
                <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={() => go(-1)} aria-label="Look anterior">
                  <ChevronIcon width={18} height={18} />
                </button>
                <button type="button" className={styles.arrow} onClick={() => go(1)} aria-label="Siguiente look">
                  <ChevronIcon width={18} height={18} />
                </button>
              </div>
            </div>

            <div className={styles.side}>
              <div className={styles.sideHead}>
                <em className="serif">Combínalo con…</em>
                <span className="label">{pad(look.pieces.length)} piezas</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={look.id}
                  className={styles.pieces}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                >
                  {look.pieces.map((p, i) => (
                    <motion.li
                      key={p.image}
                      className={styles.piece}
                      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <span className={styles.pieceImg}>
                        <Photo name={p.image} alt={p.name} position="top" />
                      </span>
                      <span className={styles.pieceText}>
                        <strong>{p.name}</strong>
                        <small>{p.detail}</small>
                      </span>
                      <span className={styles.pieceNum}>{pad(i + 1)}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>

              <div className={styles.footer}>
                <p>Precios, tallas y disponibilidad por WhatsApp. Envíos a todo México.</p>
                <Button
                  href={whatsappUrl(lookMessage(look.name))}
                  external
                  variant="wine"
                  icon={<WhatsAppIcon width={16} height={16} />}
                >
                  Pedir este look
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
