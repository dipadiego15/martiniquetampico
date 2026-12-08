import { useState } from 'react';
import { HOLIDAY_GALLERY, MARQUEE_ITEMS } from '@/data/catalog';
import { img } from '@/data/images';
import Lightbox from '@/components/ui/Lightbox';
import Marquee from '@/components/ui/Marquee';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SequinRain from '@/components/ui/SequinRain';
import styles from './Holiday.module.css';

export default function Holiday() {
  const [index, setIndex] = useState(null);

  return (
    <section id="holiday" className={styles.section}>
      <Marquee items={MARQUEE_ITEMS} tone="wine" reverse />

      <div className={`section ${styles.inner}`}>
        <SequinRain strands={30} className={styles.rain} />
        <div className="container">
          <SectionHeading
            tone="light"
            align="center"
            eyebrow="Holiday edition"
            title="Everything you need to shine"
            script="Classic Chic"
            text="Para ser la mejor vestida de estas fiestas solo necesitas un lugar: Martinique. Lentejuela, cristales, satín y capas que roban miradas."
          />

          <div className={styles.masonry}>
            {HOLIDAY_GALLERY.map((item, i) => (
              <Reveal key={item.image} from="up" delay={(i % 3) * 0.08} className={styles.item}>
                <button className={`${styles.tile} ${styles[item.size]}`} onClick={() => setIndex(i)}>
                  <img src={img(item.image)} alt={`${item.title}: ${item.caption}`} loading="lazy" />
                  <span className={styles.caption}>
                    <span className="script">{item.title}</span>
                    <small>{item.caption}</small>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Lightbox items={HOLIDAY_GALLERY} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  );
}
