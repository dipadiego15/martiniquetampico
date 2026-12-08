import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE } from '@/data/site';
import { img } from '@/data/images';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import StatusPill from '@/components/ui/StatusPill';
import SequinRain from '@/components/ui/SequinRain';
import { ArrowIcon, StarIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Hero.module.css';

const ease = [0.22, 1, 0.36, 1];
const TITLE = ['Tu', 'estilo,', 'nuestra', 'especialidad.'];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yMain = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const yFloat = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);
  const ySmall = useTransform(scrollYProgress, [0, 1], ['0%', '-70%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section id="inicio" ref={ref} className={styles.hero}>
      <SequinRain className={styles.rain} />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
            <StatusPill />
          </motion.div>

          <h1 className={styles.title}>
            {TITLE.map((word, i) => (
              <span key={word} className={styles.mask}>
                <motion.span
                  className={i === 3 ? styles.italic : undefined}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.45 + i * 0.12, duration: 1.1, ease }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className={styles.lead}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.9, ease }}
          >
            {SITE.claim}. Vestidos, blusas, conjuntos, bolsas y accesorios para armar tu outfit perfecto en{' '}
            <strong>Plaza Herradura, Tampico</strong>.
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.9, ease }}
          >
            <Button href={whatsappUrl()} external variant="whatsapp" icon={<WhatsAppIcon width={18} height={18} />}>
              Aparta tu look
            </Button>
            <Button href="#colecciones" variant="outline" icon={<ArrowIcon width={18} height={18} />}>
              Ver colecciones
            </Button>
          </motion.div>

          <motion.ul
            className={styles.facts}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            <li>
              <strong>
                {SITE.rating.value} <StarIcon width={14} height={14} />
              </strong>
              <span>en Google</span>
            </li>
            <li>
              <strong>{SITE.social.instagram.followers}</strong>
              <span>seguidoras</span>
            </li>
            <li>
              <strong>MX</strong>
              <span>envíos a todo México</span>
            </li>
          </motion.ul>
        </div>

        <div className={styles.visual}>
          <motion.div
            className={styles.arch}
            style={{ y: yMain }}
            initial={{ clipPath: 'inset(100% 0 0 0 round 999px 999px 18px 18px)' }}
            animate={{ clipPath: 'inset(0% 0 0 0 round 999px 999px 18px 18px)' }}
            transition={{ delay: 0.2, duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img
              src={img('hero-duo')}
              alt="Modelos con vestido de satín oliva y jumpsuit color vino de Martinique"
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 2, ease }}
              fetchPriority="high"
            />
          </motion.div>

          <motion.figure
            className={styles.floatCard}
            style={{ y: yFloat }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 1, ease }}
          >
            <img src={img('look-sequin-blouse')} alt="Blusa de malla con lentejuelas" />
            <figcaption>
              <span className="script">Shine on</span>
              New arrival
            </figcaption>
          </motion.figure>

          <motion.div
            className={styles.smallCard}
            style={{ y: ySmall }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.35, duration: 0.9, ease }}
          >
            <img src={img('acc-gold-moon-bag')} alt="Bolsa dorada tipo clutch" />
          </motion.div>

          <motion.div className={styles.badge} style={{ rotate }} aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#circle">CLASSIC CHIC · HOLIDAY EDITION · </textPath>
              </text>
            </svg>
            <span>M</span>
          </motion.div>
        </div>
      </div>

      <a href="#tonos" className={styles.scroll} aria-label="Desplázate hacia abajo">
        <span />
      </a>
    </section>
  );
}
