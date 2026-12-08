import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE } from '@/data/site';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import StatusPill from '@/components/ui/StatusPill';
import { StarIcon } from '@/components/ui/Icons';
import styles from './Hero.module.css';

const ease = [0.22, 1, 0.36, 1];

/** Línea del titular que sube desde una máscara. */
function Line({ children, delay, className = '' }) {
  return (
    <span className={`${styles.line} ${className}`}>
      <motion.span
        className={styles.lineInner}
        initial={{ y: '115%' }}
        animate={{ y: '0%' }}
        transition={{ delay, duration: 1.2, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yArch = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const ySquare = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section id="inicio" ref={ref} className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.topRow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <span className="label">Vestidos · Blusas · Bolsas · Accesorios</span>
          <span className="label">Plaza Herradura · Tampico</span>
        </motion.div>

        <div className={styles.stage}>
          <h1 className={styles.title}>
            <Line delay={0.35}>tu estilo,</Line>
            <Line delay={0.5} className={styles.right}>
              <b>nuestra</b>
            </Line>
            <Line delay={0.65} className={styles.third}>
              <motion.span
                className={styles.inlineImg}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.1, duration: 0.9, ease }}
              >
                <Photo name="acc-gold-moon-bag" shape="circle" alt="" eager />
              </motion.span>
              <em>especialidad</em>
            </Line>
          </h1>

          <motion.div className={styles.arch} style={{ y: yArch }}>
            <motion.div
              className={styles.archClip}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ delay: 0.2, duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.div style={{ scale: scaleImg }} className={styles.fill}>
                <Photo
                  name="hero-duo"
                  shape="arch"
                  frame
                  alt="Modelos con vestido de satín oliva y jumpsuit vino de Martinique"
                  position="center 30%"
                  eager
                />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.square}
            style={{ y: ySquare }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1, ease }}
          >
            <Photo name="look-sequin-blouse" alt="Blusa de malla con lentejuela" position="top" eager />
          </motion.div>
        </div>

        <motion.div
          className={styles.bottomRow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1, ease }}
        >
          <div className={styles.lead}>
            <StatusPill />
            <p>
              Vestidos, blusas, bolsas y accesorios seleccionados para que brilles en cada ocasión. Te esperamos en{' '}
              <strong>{SITE.address.place}</strong>, Tampico.
            </p>
          </div>

          <a href={SITE.rating.url} target="_blank" rel="noopener noreferrer" className={styles.rating}>
            <span className={styles.stars}>
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} width={11} height={11} />
              ))}
            </span>
            <strong>{SITE.rating.value}</strong>
            <small>{SITE.rating.count} opiniones en Google</small>
          </a>

          <div className={styles.ctas}>
            <Button href="#colecciones">Ver colecciones</Button>
            <Button href={whatsappUrl()} external variant="outline">
              Aparta tu look
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
