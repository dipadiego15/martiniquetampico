import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HOLIDAY_FEATURES } from '@/data/catalog';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Reveal from '@/components/ui/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import styles from './Holiday.module.css';

export default function Holiday() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const yBack = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const yFront = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  return (
    <section id="holiday" ref={ref} className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <motion.div className={styles.main} style={{ y: yBack }}>
            <Photo name="classic-chic" alt="Campaña Classic Chic, Holiday edition" position="top" />
          </motion.div>
          <motion.div className={styles.small} style={{ y: yFront }}>
            <Photo name="sequin-halters" shape="circle" alt="Tops de lentejuela cobre y negro" />
          </motion.div>

          <a href={whatsappUrl('¡Hola Martinique! Quiero ver la Holiday edition ✨')} target="_blank" rel="noopener noreferrer" className={styles.badge} aria-label="Pregunta por la Holiday edition">
            <motion.svg viewBox="0 0 120 120" style={{ rotate }} className={styles.ring}>
              <defs>
                <path id="holiday-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
              </defs>
              <text>
                <textPath href="#holiday-circle">HOLIDAY EDITION · CLASSIC CHIC · </textPath>
              </text>
            </motion.svg>
            <span className={styles.badgeCore}>
              <ArrowUpRightIcon width={18} height={18} />
            </span>
          </a>
        </div>

        <div className={styles.copy}>
          <SectionLabel index="05" light>
            Holiday edition
          </SectionLabel>
          <Reveal as="h2" className={styles.title}>
            Para brillar en <em>cada</em> <b>fiesta</b>
          </Reveal>
          <Reveal as="p" className={styles.text} delay={0.1}>
            Para ser la mejor vestida de estas fiestas solo necesitas un lugar. Lentejuela, cristales, satín y capas que
            roban miradas, con todo lo necesario para completar tu look.
          </Reveal>

          <ol className={styles.features}>
            {HOLIDAY_FEATURES.map((f, i) => (
              <Reveal as="li" key={f.title} delay={0.1 + i * 0.07}>
                <em>0{i + 1}</em>
                <span>
                  <strong>{f.title}</strong>
                  <small>{f.text}</small>
                </span>
              </Reveal>
            ))}
          </ol>

          <Button href={whatsappUrl('¡Hola Martinique! Quiero ver la Holiday edition ✨')} external variant="light">
            Ver la colección
          </Button>
        </div>
      </div>
      <span className={styles.edge} aria-hidden="true" />
    </section>
  );
}
