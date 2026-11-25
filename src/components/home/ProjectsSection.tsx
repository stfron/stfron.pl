import { projects } from '@content/projects';
import { getDictionary } from '@/i18n';
import { ProjectCard } from './ProjectCard';
import section from './section.module.css';
import styles from './ProjectsSection.module.css';

export function ProjectsSection() {
  const t = getDictionary();

  return (
    <section id="projekty" className={section.section} aria-labelledby="projekty-h">
      <h2 id="projekty-h" className={section.heading}>
        {t.projects.heading}
      </h2>
      <span className={section.hint} aria-hidden="true">
        {t.common.swipeHint}
      </span>
      <div
        className={`${section.slider} ${styles.grid}`}
        role="region"
        aria-label={t.projects.sliderLabel}
        tabIndex={0}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
