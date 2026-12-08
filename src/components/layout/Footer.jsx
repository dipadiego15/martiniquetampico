import { NAV_LINKS, SITE } from '@/data/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { formatHour } from '@/lib/hours';
import Logo from '@/components/ui/Logo';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const weekday = SITE.hours.find((h) => h.day === 1);
  const sunday = SITE.hours.find((h) => h.day === 0);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <Logo variant="light" />
          </div>
          <p className={styles.tagline}>
            <span className="script">{SITE.tagline}</span>
          </p>
          <div className={styles.socials}>
            <a href={SITE.social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={SITE.social.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h3>Explora</h3>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h3>Visítanos</h3>
          <address>
            {SITE.address.place}
            <br />
            {SITE.address.street}
            <br />
            {SITE.address.area}, {SITE.address.zip}
            <br />
            {SITE.address.city}
          </address>
        </div>

        <div className={styles.col}>
          <h3>Horario</h3>
          <p>
            Lun a Sáb · {formatHour(weekday.open)} – {formatHour(weekday.close)}
            <br />
            Domingo · {formatHour(sunday.open)} – {formatHour(sunday.close)}
          </p>
          <a className={styles.phone} href={`tel:${SITE.phone.tel}`}>
            {SITE.phone.display}
          </a>
        </div>
      </div>

      <div className={styles.giant} aria-hidden="true">
        Martinique
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {SITE.fullName}. Todos los derechos reservados.
        </p>
        <p className={styles.credits}>
          Diseño y desarrollo por{' '}
          <a href={SITE.credits.url} target="_blank" rel="noopener">
            {SITE.credits.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
