import { AboutSection } from '@/components/home/AboutSection';
import { Hero } from '@/components/home/Hero';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Hero />
      <ProjectsSection />
      <AboutSection />
    </div>
  );
}
