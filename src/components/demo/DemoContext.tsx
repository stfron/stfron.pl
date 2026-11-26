'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { projects, type Project } from '@content/projects';
import { DemoDialog } from './DemoDialog';

interface DemoContextValue {
  open: (slug: string, trigger: HTMLElement) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used inside <DemoProvider>');
  return ctx;
}

/** Holds the currently opened demo and renders the demo window. */
export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const open = useCallback((slug: string, el: HTMLElement) => {
    trigger.current = el;
    setProject(projects.find((p) => p.slug === slug) ?? null);
  }, []);

  const close = useCallback(() => {
    setProject(null);
    // Return focus to the button that opened the demo.
    trigger.current?.focus();
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <DemoContext.Provider value={value}>
      {children}
      {project ? <DemoDialog key={project.slug} project={project} onClose={close} /> : null}
    </DemoContext.Provider>
  );
}
