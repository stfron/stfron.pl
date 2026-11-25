import type { Project } from '@content/projects';
import styles from './ProjectCover.module.css';

/** Simple CSS illustration on the project's colour. Decorative only. */
export function ProjectCover({ cover }: { cover: Project['cover'] }) {
  return (
    <div className={styles.cover} style={{ background: cover.background }} aria-hidden="true">
      {cover.variant === 'window' && (
        <div className={styles.window}>
          <span className={styles.windowTitle} />
          <span className={styles.windowLine} style={{ width: '70%' }} />
          <span className={styles.windowLine} style={{ width: '55%' }} />
          <span className={styles.windowBlock} />
        </div>
      )}
      {cover.variant === 'bars' && (
        <>
          <span className={styles.circle} />
          <div className={styles.chart}>
            {[40, 75, 55].map((h) => (
              <span key={h} className={styles.bar} style={{ height: `${h}%` }} />
            ))}
            <span className={`${styles.bar} ${styles.barAccent}`} style={{ height: '90%' }} />
          </div>
        </>
      )}
      {cover.variant === 'grid' && (
        <div className={styles.grid}>
          {(['accent', 'white', 'dim', 'accent', 'dim', 'accent', 'white', 'dim'] as const).map(
            (tone, i) => (
              <span key={i} className={styles[tone]} />
            ),
          )}
        </div>
      )}
    </div>
  );
}
