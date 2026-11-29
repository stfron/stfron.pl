import { DemoProvider } from '@/components/demo/DemoContext';
import { AboutSection } from '@/components/home/AboutSection';
import { CtaBlock } from '@/components/home/CtaBlock';
import { Hero } from '@/components/home/Hero';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { StackContactSection } from '@/components/home/StackContactSection';
import { jsonLd, personJsonLd } from '@/lib/seo';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personJsonLd())} />
      <Hero />
      <DemoProvider>
        <ProjectsSection />
      </DemoProvider>
      <AboutSection />
      <StackContactSection />
      <CtaBlock />
    </div>
  );
}
