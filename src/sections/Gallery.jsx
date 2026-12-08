import { useState } from 'react';
import { GALLERY } from '@/data/catalog';
import { SITE } from '@/data/site';
import Button from '@/components/ui/Button';
import Lightbox from '@/components/ui/Lightbox';
import Photo from '@/components/ui/Photo';
import Reveal from '@/components/ui/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { InstagramIcon } from '@/components/ui/Icons';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [index, setIndex] = useState(null);

  return (
    <section id="galeria" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.head}>
          <div>
            <SectionLabel index="06">Galería</SectionLabel>
            <Reveal as="h2" className={styles.title}>
              Síguenos en <b>{SITE.social.instagram.handle}</b>
            </Reveal>
          </div>
          <Button
            href={SITE.social.instagram.url}
            external
            variant="outline"
            size="sm"
            icon={<InstagramIcon width={15} height={15} />}
          >
            Ver Instagram
          </Button>
        </header>

        <div className={styles.masonry}>
          {GALLERY.map((item, i) => (
            <Reveal key={item.image} delay={(i % 3) * 0.08} className={styles.item}>
              <button className={styles.tile} onClick={() => setIndex(i)} aria-label={`Ver ${item.title}`}>
                <Photo name={item.image} shape={item.shape ?? 'rect'} alt={`${item.title}: ${item.caption}`} />
                <span className={styles.caption}>
                  <em className="serif">{item.title}</em>
                  <small>{item.caption}</small>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox items={GALLERY} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  );
}
