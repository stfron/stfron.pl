import { projects } from '@content/projects';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { buildStack } from '@/lib/tech';
import { CopyButton } from '../ui/CopyButton';
import { CopyIcon } from '../ui/CopyIcon';
import section from './section.module.css';
import styles from './StackContactSection.module.css';

export function StackContactSection() {
  const t = getDictionary();
  const stack = buildStack(projects);

  return (
    <section className={styles.row} aria-label={`${t.stack.heading} i ${t.contactLinks.heading}`}>
      <div id="stack" className={styles.column}>
        <h2 className={section.heading}>{t.stack.heading}</h2>
        <ul className={styles.chips}>
          {stack.map(({ key, tech }) => (
            <li key={key} className={styles.chip}>
              {tech.wordmark ? (
                // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG
                <img
                  src={tech.wordmark.src}
                  alt={tech.label}
                  width={tech.wordmark.width}
                  height={tech.wordmark.height}
                />
              ) : (
                <>
                  {tech.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG
                    <img src={tech.icon} alt="" width={22} height={22} />
                  ) : null}
                  {tech.label}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div id="kontakt" className={styles.column}>
        <h2 className={section.heading}>{t.contactLinks.heading}</h2>
        <ul className={styles.links}>
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">
              {t.contactLinks.github}
            </a>
          </li>
          <li>
            <a href={site.links.linkedin}>{t.contactLinks.linkedin}</a>
          </li>
          <li>
            <a href={site.links.cv}>{t.contactLinks.cv}</a>
          </li>
          <li>
            <CopyButton
              value={site.email}
              className={styles.copy}
              aria-label={`${t.contactLinks.copyEmail}: ${site.email}`}
            >
              {site.email}
              <CopyIcon />
            </CopyButton>
          </li>
        </ul>
      </div>
    </section>
  );
}
