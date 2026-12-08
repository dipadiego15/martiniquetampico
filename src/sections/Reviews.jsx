import { SITE } from '@/data/site';
import { TESTIMONIALS } from '@/data/catalog';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { StarIcon } from '@/components/ui/Icons';
import styles from './Reviews.module.css';

export default function Reviews() {
  return (
    <section className={`section ${styles.section}`} aria-label="Opiniones">
      <div className="container">
        <Reveal className={styles.banner} from="scale">
          <div className={styles.score}>
            <strong>{SITE.rating.value}</strong>
            <span>
              <span className={styles.stars}>
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} width={14} height={14} />
                ))}
              </span>
              {SITE.rating.count} opiniones en Google
            </span>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Envíos</dt>
              <dd>Todo México</dd>
            </div>
            <div>
              <dt>Comunidad</dt>
              <dd>{SITE.social.instagram.followers}</dd>
            </div>
          </dl>
          <Button href={SITE.rating.url} external variant="light" size="sm">
            Leer reseñas ↗
          </Button>
        </Reveal>

        <div className={styles.quotes}>
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="figure" key={t.author} delay={i * 0.1} className={styles.quote}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <span className={styles.avatar}>{t.author[0]}</span>
                {t.author} · Google
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
