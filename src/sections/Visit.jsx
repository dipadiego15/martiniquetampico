import { SITE } from '@/data/site';
import { formatHour } from '@/lib/hours';
import { whatsappUrl } from '@/lib/whatsapp';
import { useStoreStatus } from '@/hooks/useStoreStatus';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import StatusPill from '@/components/ui/StatusPill';
import { PinIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Visit.module.css';

export default function Visit() {
  const status = useStoreStatus();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.maps.query)}&z=16&output=embed`;

  return (
    <section id="visitanos" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.mapWrap} from="scale">
          <div className={styles.map}>
            <iframe
              title="Mapa de Martinique Boutique en Plaza Herradura, Tampico"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <span className={styles.mapTag}>
            <PinIcon width={14} height={14} /> {SITE.address.place}
          </span>
        </Reveal>

        <div className={styles.info}>
          <SectionLabel index="07">Visítanos</SectionLabel>
          <Reveal as="h2" className={styles.title}>
            Te esperamos en
            <br />
            <b>{SITE.address.place}</b>
          </Reveal>

          <dl className={styles.table}>
            <div className={styles.row}>
              <dt>Dirección</dt>
              <dd>
                {SITE.address.street}
                <br />
                {SITE.address.area}
                <br />
                {SITE.address.zip} {SITE.address.city}
              </dd>
            </div>
            <div className={styles.row}>
              <dt>
                Horario
                <span className={styles.pill}>
                  <StatusPill compact />
                </span>
              </dt>
              <dd>
                <ul className={styles.hours}>
                  {SITE.hours.map((h) => (
                    <li key={h.day} className={h.day === status.today ? styles.today : undefined}>
                      <span>
                        {h.label}
                        {h.day === status.today && <em> hoy</em>}
                      </span>
                      <span>
                        {formatHour(h.open)} – {formatHour(h.close)}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>Contacto</dt>
              <dd>
                <a href={`tel:${SITE.phone.tel}`} className={styles.phone}>
                  {SITE.phone.display}
                </a>
              </dd>
            </div>
          </dl>

          <div className={styles.actions}>
            <Button href={SITE.maps.directions} external icon={<PinIcon width={16} height={16} />}>
              Cómo llegar
            </Button>
            <Button href={whatsappUrl()} external variant="outline" icon={<WhatsAppIcon width={16} height={16} />}>
              WhatsApp
            </Button>
            <a href={SITE.maps.waze} target="_blank" rel="noopener noreferrer" className={styles.waze}>
              Abrir en Waze ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
