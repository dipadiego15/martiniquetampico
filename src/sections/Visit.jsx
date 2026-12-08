import { SITE } from '@/data/site';
import { formatHour } from '@/lib/hours';
import { whatsappUrl } from '@/lib/whatsapp';
import { useStoreStatus } from '@/hooks/useStoreStatus';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import StatusPill from '@/components/ui/StatusPill';
import { ArrowIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Visit.module.css';

export default function Visit() {
  const status = useStoreStatus();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.maps.query)}&z=16&output=embed`;

  return (
    <section id="visitanos" className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Visítanos"
          title="Te esperamos en"
          script="Plaza Herradura"
          text="Ven a probarte tus favoritos. Si no puedes venir, te atendemos por WhatsApp y enviamos a todo México."
        />

        <div className={styles.grid}>
          <Reveal className={styles.card} from="left">
            <div className={styles.block}>
              <span className={styles.label}>
                <PinIcon width={16} height={16} /> Dirección
              </span>
              <address>
                <strong>{SITE.address.place}</strong>
                <br />
                {SITE.address.street}
                <br />
                {SITE.address.area}, {SITE.address.zip} · {SITE.address.city}
              </address>
            </div>

            <div className={styles.block}>
              <div className={styles.hoursHead}>
                <span className={styles.label}>Horario</span>
                <StatusPill />
              </div>
              <ul className={styles.hours}>
                {SITE.hours.map((h) => (
                  <li key={h.day} className={h.day === status.today ? styles.today : undefined}>
                    <span>
                      {h.label}
                      {h.day === status.today && <em> · hoy</em>}
                    </span>
                    <span>
                      {formatHour(h.open)} – {formatHour(h.close)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <span className={styles.label}>
                <PhoneIcon width={16} height={16} /> Teléfono
              </span>
              <a href={`tel:${SITE.phone.tel}`} className={styles.phone}>
                {SITE.phone.display}
              </a>
            </div>

            <div className={styles.actions}>
              <Button href={whatsappUrl()} external variant="whatsapp" icon={<WhatsAppIcon width={18} height={18} />}>
                WhatsApp
              </Button>
              <Button href={SITE.maps.directions} external variant="outline" icon={<ArrowIcon width={18} height={18} />}>
                Cómo llegar
              </Button>
            </div>
            <a href={SITE.maps.waze} target="_blank" rel="noopener noreferrer" className={styles.waze}>
              Abrir en Waze →
            </a>
          </Reveal>

          <Reveal className={styles.map} from="right" delay={0.1}>
            <iframe
              title="Mapa de Martinique Boutique en Plaza Herradura, Tampico"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
