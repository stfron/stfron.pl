import Link from 'next/link';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { ExpandableText } from './ExpandableText';
import section from './section.module.css';
import styles from './AboutSection.module.css';

export function AboutSection() {
  const t = getDictionary();
  const a = t.about;

  return (
    <section id="o-mnie" className={section.section} aria-labelledby="o-mnie-h">
      <h2 id="o-mnie-h" className={section.heading}>
        {a.heading}
      </h2>
      <span className={section.hint} aria-hidden="true">
        {t.common.swipeHint}
      </span>
      <div className={styles.layout}>
        <div className={styles.person}>
          <div className={styles.photo} role="img" aria-label={a.photoLabel}>
            {a.photoPlaceholder}
          </div>
          <span className={styles.name}>{site.name}</span>
          <span className={styles.nick}>{site.nick}</span>
        </div>
        <div
          className={`${section.slider} ${styles.tiles}`}
          role="region"
          aria-label={a.sliderLabel}
          tabIndex={0}
        >
          {a.tiles.map((tile, i) => (
            <div key={tile.title} className={`${section.card} ${styles.tile}`}>
              <h3 className={styles.title}>{tile.title}</h3>
              <p className={styles.text}>{tile.text}</p>
              {'link' in tile && tile.link ? (
                <Link href={tile.link.href} className={styles.link}>
                  {tile.link.label}
                </Link>
              ) : (
                <ExpandableText
                  id={`o-mnie-wiecej-${i}`}
                  expandLabel={a.expand}
                  collapseLabel={a.collapse}
                >
                  {'more' in tile && tile.more ? <p className={styles.text}>{tile.more}</p> : null}
                  {'moreList' in tile && tile.moreList ? (
                    <ul className={styles.list}>
                      {tile.moreList.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </ExpandableText>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
