import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { LOOKBOOK } from '@/data/catalog';
import { lookMessage, whatsappUrl } from '@/lib/whatsapp';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import Photo from '@/components/ui/Photo';
import SectionLabel from '@/components/ui/SectionLabel';
import styles from './Lookbook.module.css';

function Card({ look, index }) {
  return (
    <a
      href={whatsappUrl(lookMessage(look.name))}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} ${look.offset ? styles.offset : ''}`}
    >
      <Photo name={look.image} shape={look.shape} frame alt={`Look ${look.name}`} position="top" className={styles.photo} />
      <span className={styles.caption}>
        <em>0{index + 1}</em>
        <span>
          <strong>{look.name}</strong>
          <small>{look.note}</small>
        </span>
      </span>
    </a>
  );
}

function Intro() {
  return (
    <div className={styles.intro}>
      <SectionLabel index="02">Lookbook</SectionLabel>
      <h2 className={styles.title}>
        Looks que
        <br />
        se <b>lucen</b>
      </h2>
      <p>Cada look está pensado para una ocasión. Toca el que te guste y te lo apartamos por WhatsApp.</p>
    </div>
  );
}

function MobileLookbook() {
  return (
    <section id="lookbook" className={`section ${styles.mobile}`}>
      <div className="container">
        <Intro />
      </div>
      <div className={styles.mobileTrack}>
        {LOOKBOOK.map((look, i) => (
          <Card key={look.name} look={look} index={i} />
        ))}
      </div>
    </section>
  );
}

export default function Lookbook() {
  const pinned = useMediaQuery('(min-width: 901px)');
  return pinned ? <PinnedLookbook /> : <MobileLookbook />;
}

/** Escritorio: la sección se fija y el carrusel avanza en horizontal con el scroll. */
function PinnedLookbook() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      className={styles.section}
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className={styles.sticky}>
        <motion.div ref={trackRef} className={styles.track} style={{ x }}>
          <Intro />
          {LOOKBOOK.map((look, i) => (
            <Card key={look.name} look={look} index={i} />
          ))}
        </motion.div>
        <div className={`container ${styles.progress}`}>
          <span className={styles.progressTrack}>
            <motion.span className={styles.progressBar} style={{ width: bar }} />
          </span>
        </div>
      </div>
    </section>
  );
}
