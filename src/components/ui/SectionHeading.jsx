import Reveal from './Reveal';
import styles from './SectionHeading.module.css';

/** Encabezado editorial: eyebrow + título (con palabra en script opcional) + texto. */
export default function SectionHeading({ eyebrow, title, script, text, align = 'left', tone = 'dark' }) {
  return (
    <header className={`${styles.heading} ${styles[align]} ${styles[tone]}`}>
      {eyebrow && (
        <Reveal as="span" className="eyebrow">
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" className={styles.title} delay={0.08}>
        {title}
        {script && <span className={`script ${styles.script}`}>{script}</span>}
      </Reveal>
      {text && (
        <Reveal as="p" className={styles.text} delay={0.16}>
          {text}
        </Reveal>
      )}
    </header>
  );
}
