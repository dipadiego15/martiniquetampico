import { NAV_LINKS, SITE } from '@/data/site';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.cta}>
          <span className={`label ${styles.label}`}>
            <span className={styles.dash} /> Hablemos
          </span>
          <Reveal as="h2" className={styles.title}>
            ¿Buscas el look <b>perfecto?</b>
          </Reveal>
          <Button href={whatsappUrl()} external variant="light" icon={<WhatsAppIcon width={16} height={16} />}>
            Escríbenos por WhatsApp
          </Button>
        </div>

        <div className={styles.cols}>
          <div>
            <h3 className={styles.colTitle}>Navegación</h3>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.colTitle}>Boutique</h3>
            <address>
              {SITE.address.place}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.area}
              <br />
              {SITE.address.zip} {SITE.address.city}
            </address>
            <a href={`tel:${SITE.phone.tel}`} className={styles.phone}>
              {SITE.phone.display}
            </a>
          </div>
          <div>
            <h3 className={styles.colTitle}>Síguenos</h3>
            <ul>
              <li>
                <a href={SITE.social.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={SITE.social.facebook.url} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`container ${styles.wordmark}`} aria-hidden="true">
        <span className={styles.wordMain}>martinique</span>
        <span className={styles.wordAccent}>boutique</span>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {SITE.fullName}. Todos los derechos reservados.
        </p>
        <p>
          Sitio realizado por{' '}
          <a href={SITE.credits.url} target="_blank" rel="noopener" className={styles.credit}>
            aixpro
          </a>
        </p>
      </div>
    </footer>
  );
}
