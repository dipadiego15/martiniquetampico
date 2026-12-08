import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { BAGS } from '@/data/catalog';
import { img } from '@/data/images';
import { whatsappUrl } from '@/lib/whatsapp';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { ArrowIcon } from '@/components/ui/Icons';
import styles from './Bags.module.css';

/** Tarjeta con inclinación 3D que sigue al cursor. */
function TiltCard({ bag, index }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(x, [0, 1], ['0%', '100%']);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <Reveal from="up" delay={index * 0.1} className={styles.cell}>
      <motion.a
        href={whatsappUrl(`¡Hola Martinique! Me interesa la bolsa "${bag.name}" 👜 ¿Está disponible?`)}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.card}
        style={{ rotateX, rotateY }}
        onPointerMove={onMove}
        onPointerLeave={reset}
      >
        <span className={styles.frame} />
        <img src={img(bag.image)} alt={`Bolsa ${bag.name}`} loading="lazy" />
        <motion.span className={styles.glare} style={{ left: glareX }} />
        <span className={styles.meta}>
          <span>
            <strong>{bag.name}</strong>
            <small>{bag.detail}</small>
          </span>
          <ArrowIcon width={18} height={18} />
        </span>
      </motion.a>
    </Reveal>
  );
}

export default function Bags() {
  return (
    <section id="bolsas" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <SectionHeading
            eyebrow="New arrivals"
            title="Timeless"
            script="elegance"
            text="Bolsas estructuradas con herrajes dorados, clutches metálicos y piezas statement que completan cualquier look."
          />
        </div>
        <div className={styles.grid}>
          {BAGS.map((bag, i) => (
            <TiltCard key={bag.name} bag={bag} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
