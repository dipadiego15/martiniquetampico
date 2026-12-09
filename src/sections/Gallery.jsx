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

/** En móvil se muestran las primeras fotos y el resto con “Ver más”. */
const MOBILE_PREVIEW = 4;

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const { handle, url } = SITE.social.instagram;

  return (
    <section id="galeria" className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.head}>
          <div className={styles.headText}>
            <SectionLabel index="06">Galería</SectionLabel>
            <Reveal as="h2" className={styles.title}>
              Lo nuevo, <em>directo</em>
              <br />
              de la <b>boutique</b>
            </Reveal>
          </div>
          <div className={styles.headAside}>
            <p>
              Novedades, looks y llegadas de temporada. Toca cualquier foto para verla completa y síguenos en{' '}
              <a href={url} target="_blank" rel="noopener noreferrer">
                {handle}
              </a>
              .
            </p>
            <Button href={url} external variant="outline" size="sm" icon={<InstagramIcon width={15} height={15} />}>
              Ver Instagram
            </Button>
          </div>
        </header>

        <div className={`${styles.grid} ${expanded ? '' : styles.collapsed}`}>
          {GALLERY.map((item, i) => (
            <Reveal
              key={item.image}
              from="scale"
              delay={(i % 4) * 0.06}
              className={`${styles.cell} ${i >= MOBILE_PREVIEW ? styles.extra : ''}`}
              style={{ gridArea: `g${i}` }}
            >
              <button className={styles.tile} onClick={() => setIndex(i)} aria-label={`Ver ${item.title}`}>
                <Photo name={item.image} alt={`${item.title}: ${item.caption}`} position={item.position ?? 'top'} />
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.zoom} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
                <span className={styles.caption}>
                  <em className="serif">{item.title}</em>
                  <small>{item.caption}</small>
                </span>
              </button>
            </Reveal>
          ))}

          <Reveal from="scale" className={`${styles.cell} ${styles.extra}`} style={{ gridArea: 'cta' }}>
            <a href={url} target="_blank" rel="noopener noreferrer" className={styles.cta}>
              <InstagramIcon width={26} height={26} />
              <span className={styles.ctaText}>
                <em className="serif">Síguenos</em>
                <strong>{handle}</strong>
              </span>
              <span className={styles.ctaArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
        </div>

        {!expanded && (
          <div className={styles.more}>
            <button type="button" className={styles.moreBtn} onClick={() => setExpanded(true)}>
              Ver más fotos <span aria-hidden="true">+{GALLERY.length - MOBILE_PREVIEW}</span>
            </button>
          </div>
        )}
      </div>

      <Lightbox items={GALLERY} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  );
}
