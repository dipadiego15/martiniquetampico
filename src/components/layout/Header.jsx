import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, SITE } from '@/data/site';
import { useScrolled } from '@/hooks/useScrolled';
import { useLockBody } from '@/hooks/useLockBody';
import { whatsappUrl } from '@/lib/whatsapp';
import { formatHour } from '@/lib/hours';
import Logo from '@/components/ui/Logo';
import Photo from '@/components/ui/Photo';
import StatusPill from '@/components/ui/StatusPill';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Header.module.css';

const ease = [0.76, 0, 0.24, 1];

export default function Header() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(0);
  useLockBody(open);
  const close = () => setOpen(false);

  const weekday = SITE.hours.find((h) => h.day === 1);
  const sunday = SITE.hours.find((h) => h.day === 0);
  const previews = ['look-olive-gown', 'look-sequin-blouse', 'blouse-cocoa', 'wine-halter-dress', 'sequin-skirts', 'classic-chic', 'look-mocha-satin'];

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${open ? styles.isOpen : ''}`}>
        <div className={styles.inner}>
          <button
            className={styles.menuBtn}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <span className={styles.burger} aria-hidden="true">
              <span />
              <span />
            </span>
            <span className={styles.menuText}>{open ? 'Cerrar' : 'Menú'}</span>
          </button>

          <a href="#inicio" className={styles.brand} aria-label="Martinique, ir al inicio" onClick={close}>
            <Logo variant={open ? 'light' : 'dark'} />
          </a>

          <div className={styles.actions}>
            <span className={styles.status}>
              <StatusPill tone={open ? 'dark' : 'light'} compact />
            </span>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={styles.contact}>
              <span className={styles.contactDot} />
              <span className={styles.contactText}>Escríbenos</span>
              <WhatsAppIcon width={15} height={15} className={styles.contactIcon} />
            </a>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className={styles.menu}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease }}
          >
            <div className={styles.menuGrid}>
              <nav className={styles.menuNav} aria-label="Principal">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    onMouseEnter={() => setHovered(i)}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className={styles.menuIndex}>0{i + 1}</span>
                    <span className={styles.menuLabel}>{link.label}</span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className={styles.menuAside}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.6 }}
              >
                <div className={styles.menuPhoto}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={previews[hovered]}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className={styles.menuPhotoInner}
                    >
                      <Photo name={previews[hovered]} shape="arch" position="top" />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className={styles.menuInfo}>
                  <p>
                    <span className="label">Boutique</span>
                    {SITE.address.place}, {SITE.address.street}
                    <br />
                    {SITE.address.city}
                  </p>
                  <p>
                    <span className="label">Horario</span>
                    Lun a Sáb · {formatHour(weekday.open)} – {formatHour(weekday.close)}
                    <br />
                    Dom · {formatHour(sunday.open)} – {formatHour(sunday.close)}
                  </p>
                  <div className={styles.menuLinks}>
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon width={16} height={16} /> {SITE.phone.display}
                    </a>
                    <a href={SITE.social.instagram.url} target="_blank" rel="noopener noreferrer">
                      <InstagramIcon width={16} height={16} /> {SITE.social.instagram.handle}
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
