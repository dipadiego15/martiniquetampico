import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, SITE } from '@/data/site';
import { useScrolled } from '@/hooks/useScrolled';
import { useLockBody } from '@/hooks/useLockBody';
import { whatsappUrl } from '@/lib/whatsapp';
import Logo from '@/components/ui/Logo';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons';
import styles from './Header.module.css';

export default function Header() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  useLockBody(open);
  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${open ? styles.menuOpen : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand} aria-label="Martinique, ir al inicio" onClick={close}>
          <Logo variant={open ? 'light' : 'dark'} />
        </a>

        <nav className={styles.nav} aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href={SITE.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            <WhatsAppIcon width={16} height={16} />
            <span>Escríbenos</span>
          </a>
          <button
            className={styles.burger}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.mobile}
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className={styles.mobileNav} aria-label="Menú móvil">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className={styles.index}>0{i + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className={styles.mobileFooter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={styles.mobileCta}>
                <WhatsAppIcon width={18} height={18} /> WhatsApp · {SITE.phone.display}
              </a>
              <p>
                {SITE.address.place} · {SITE.address.city}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
