import styles from './PageHeader.module.css';

/** "~/stfron/…" path, H1 and lead used at the top of sub-pages. */
export function PageHeader({ path, title, lead }: { path: string; title: string; lead: string }) {
  return (
    <header className={styles.header}>
      <span className={styles.path}>{path}</span>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.lead}>{lead}</p>
    </header>
  );
}
