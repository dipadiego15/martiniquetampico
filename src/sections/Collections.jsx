import { COLLECTIONS } from '@/data/catalog';
import { img } from '@/data/images';
import { whatsappUrl } from '@/lib/whatsapp';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { ArrowIcon } from '@/components/ui/Icons';
import styles from './Collections.module.css';

export default function Collections() {
  return (
    <section id="colecciones" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <SectionHeading
            eyebrow="Colecciones"
            title="Todo tu look"
            script="en un solo lugar"
            text="Desde el outfit perfecto hasta los accesorios que hacen toda la diferencia. Nuevos drops cada semana."
          />
        </div>

        <div className={styles.grid}>
          {COLLECTIONS.map((c, i) => (
            <Reveal
              key={c.id}
              as="a"
              from="scale"
              delay={i * 0.08}
              href={whatsappUrl(`¡Hola Martinique! Me interesa ver lo nuevo en ${c.title.toLowerCase()} ✨`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.card} ${styles[`c${i}`]}`}
            >
              <img src={img(c.image)} alt={c.title} loading="lazy" />
              <span className={styles.overlay} />
              <span className={styles.content}>
                <span className={styles.index}>0{i + 1}</span>
                <span className={styles.title}>{c.title}</span>
                <span className={styles.subtitle}>{c.subtitle}</span>
                <span className={styles.cta}>
                  Preguntar disponibilidad <ArrowIcon width={16} height={16} />
                </span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
