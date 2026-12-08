import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';
import { SITE } from '@/data/site';
import { TESTIMONIALS } from '@/data/catalog';
import { img } from '@/data/images';
import Reveal from '@/components/ui/Reveal';
import { SparkleIcon, StarIcon, TruckIcon, ClockIcon } from '@/components/ui/Icons';
import styles from './About.module.css';

function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setValue });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const FEATURES = [
  { icon: SparkleIcon, title: 'Asesoría de imagen', text: 'Te ayudamos a armar el outfit perfecto para tu ocasión.' },
  { icon: TruckIcon, title: 'Envíos a todo México', text: 'Pide por WhatsApp y recibe en la puerta de tu casa.' },
  { icon: ClockIcon, title: 'Abierto los 7 días', text: 'Lunes a sábado 10 am – 9 pm · Domingo 11 am – 8:30 pm.' },
];

export default function About() {
  return (
    <section id="nosotras" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <Reveal from="left" className={styles.imgMain}>
            <img src={img('shopping-cart')} alt="Bolsas de compra y regalos de Martinique" loading="lazy" />
          </Reveal>
          <Reveal from="up" delay={0.2} className={styles.imgSecond}>
            <img src={img('mocha-jumpsuit')} alt="Jumpsuit de satín mocha" loading="lazy" />
          </Reveal>
          <span className={`script ${styles.signature}`}>It’s shopping time</span>
        </div>

        <div className={styles.copy}>
          <Reveal as="span" className="eyebrow">
            Sobre Martinique
          </Reveal>
          <Reveal as="h2" className={styles.title} delay={0.08}>
            {SITE.claim}
            <span className={styles.titleAccent}> está en Tampico.</span>
          </Reveal>
          <Reveal as="p" className={styles.text} delay={0.16}>
            {SITE.description} Ven, pruébate tus favoritos y déjate sorprender: cada semana llegan nuevas piezas
            seleccionadas para que siempre te veas increíble.
          </Reveal>

          <ul className={styles.features}>
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={0.2 + i * 0.08}>
                <span className={styles.featureIcon}>
                  <Icon width={20} height={20} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </Reveal>
            ))}
          </ul>

          <div className={styles.stats}>
            <div>
              <strong>
                <CountUp to={9.7} decimals={1} suffix="K" />
              </strong>
              <span>Seguidoras en Instagram</span>
            </div>
            <div>
              <strong>
                <CountUp to={SITE.rating.value} decimals={1} />
                <StarIcon width={18} height={18} />
              </strong>
              <span>Calificación en Google</span>
            </div>
            <div>
              <strong>
                <CountUp to={7} />
              </strong>
              <span>Días a la semana</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.reviews}`}>
        {TESTIMONIALS.map((t, i) => (
          <Reveal as="figure" key={t.author} delay={i * 0.12} className={styles.review}>
            <div className={styles.stars} aria-label="5 estrellas">
              {Array.from({ length: 5 }, (_, s) => (
                <StarIcon key={s} width={14} height={14} />
              ))}
            </div>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <strong>{t.author}</strong> · Reseña en {t.source}
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
