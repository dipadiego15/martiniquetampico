import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react';
import { MANIFESTO } from '@/data/catalog';
import { SITE } from '@/data/site';
import Photo from '@/components/ui/Photo';
import SectionLabel from '@/components/ui/SectionLabel';
import styles from './Manifesto.module.css';

/** Divide el manifiesto en palabras, imágenes en línea y énfasis. */
const TOKENS = MANIFESTO.split(' ').map((raw) => {
  const imgMatch = raw.match(/^\[img:(.+)\]$/);
  if (imgMatch) return { type: 'img', name: imgMatch[1] };
  const em = raw.startsWith('*');
  return { type: 'word', text: raw.replace(/\*/g, ''), em };
});

function Word({ token, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  if (token.type === 'img') {
    return (
      <motion.span className={styles.inlineImg} style={{ opacity }}>
        <Photo name={token.name} shape="pill" alt="" />
      </motion.span>
    );
  }
  return (
    <motion.span style={{ opacity }} className={token.em ? styles.em : undefined}>
      {token.text}{' '}
    </motion.span>
  );
}

function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setValue });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const step = 1 / TOKENS.length;

  return (
    <section id="nosotras" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <SectionLabel index="01">Nosotras</SectionLabel>
        <p ref={ref} className={styles.text}>
          {TOKENS.map((token, i) => (
            <Word key={i} token={token} progress={scrollYProgress} range={[i * step, i * step + step * 3]} />
          ))}
        </p>
      </div>

      <div className={`container ${styles.stats}`}>
        <div className={styles.stat}>
          <strong>
            <CountUp to={10} /> <small>am</small>
          </strong>
          <span>abrimos todos los días, de lunes a domingo</span>
        </div>
        <div className={styles.stat}>
          <strong>
            <CountUp to={SITE.rating.value} decimals={1} />
            <em>★</em>
          </strong>
          <span>calificación en Google</span>
        </div>
        <div className={styles.stat}>
          <strong>
            <CountUp to={9.7} decimals={1} suffix="K" />
          </strong>
          <span>seguidoras en Instagram</span>
        </div>
      </div>
    </section>
  );
}
