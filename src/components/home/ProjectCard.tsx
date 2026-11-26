import type { Project } from '@content/projects';
import { getDictionary } from '@/i18n';
import { techRegistry } from '@/lib/tech';
import { typo } from '@/lib/typography';
import { DemoButton } from '../demo/DemoButton';
import buttons from '../ui/buttons.module.css';
import { ProjectCover } from './ProjectCover';
import section from './section.module.css';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const t = getDictionary().projects;
  const meta = [
    String(index + 1).padStart(2, '0'),
    ...project.stack.map((key) => techRegistry[key]?.label ?? key),
  ].join(' · ');

  return (
    <article className={`${section.card} ${styles.card}`}>
      <ProjectCover cover={project.cover} />
      <div className={styles.body}>
        <span className={styles.meta}>{meta}</span>
        <h3 className={styles.title}>{typo(project.title)}</h3>
        <p className={styles.description}>{typo(project.description)}</p>
        <div className={styles.action}>
          <DemoButton slug={project.slug} className={buttons.terminal}>
            {t.runDemo}
          </DemoButton>
        </div>
      </div>
    </article>
  );
}
