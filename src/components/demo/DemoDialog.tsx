'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@content/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { getDictionary } from '@/i18n';
import { finalTerminalState, promptFor, terminalSteps, type TerminalState } from '@/lib/terminal';
import styles from './DemoDialog.module.css';

type Phase = 'terminal' | 'browser';

const EMPTY: TerminalState = { lines: [], prompt: promptFor('~'), typing: '', done: false };

/**
 * Demo window: a terminal "starts" the project, then a browser window shows it.
 * Native <dialog> + showModal() gives aria-modal, Esc and a focus trap.
 */
export function DemoDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const t = getDictionary().demo;
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const browserCloseRef = useRef<HTMLButtonElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const [step, setPhase] = useState<Phase>('terminal');
  // Reduced motion: jump straight to the result.
  const phase: Phase = reduced ? 'browser' : step;
  const [term, setTerm] = useState<TerminalState>(EMPTY);

  // Open as a modal on mount.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // Replay the terminal script.
  useEffect(() => {
    if (phase !== 'terminal') return;
    const steps = terminalSteps(project.terminal.lines);
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const step = steps.next().value;
      if (!step) return;
      timer = setTimeout(() => {
        if (step.state.done) setPhase('browser');
        else {
          setTerm(step.state);
          tick();
        }
      }, step.delay);
    };
    tick();
    return () => clearTimeout(timer);
  }, [phase, project]);

  // Keep the newest terminal line in view.
  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [term]);

  // Focus moves into the browser window once it appears.
  useEffect(() => {
    if (phase === 'browser') browserCloseRef.current?.focus();
  }, [phase]);

  const skip = () => {
    setTerm(finalTerminalState(project.terminal.lines));
    setPhase('browser');
  };

  const label = `${phase === 'terminal' ? t.terminalLabel : t.browserLabel}: ${project.title}`;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        dialogRef.current?.close();
      }}
    >
      {phase === 'terminal' ? (
        <div className={styles.terminal}>
          <div className={styles.bar}>
            <span className={styles.title}>~/stfron/{project.terminal.dir} — zsh</span>
            <button type="button" className={styles.termButton} onClick={skip}>
              {t.skip}
            </button>
            <button
              type="button"
              className={styles.termButton}
              aria-label={t.close}
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
          </div>
          <div ref={outputRef} className={styles.output} aria-live="off">
            {term.lines.map((line, i) => (
              <div key={i} className={styles[line.kind]}>
                {line.prompt ? <span className={styles.prompt}>{line.prompt} </span> : null}
                {line.text}
              </div>
            ))}
            <div>
              <span className={styles.prompt}>{term.prompt}</span> {term.typing}
              <span className={styles.cursor} aria-hidden="true">
                ▌
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.browser}>
          <div className={styles.addressBar}>
            <span className={styles.url}>{project.demoUrl || project.terminal.url}</span>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.newTab}
              >
                {t.openInNewTab}
              </a>
            ) : null}
            <button
              ref={browserCloseRef}
              type="button"
              className={styles.browserClose}
              aria-label={t.close}
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
          </div>
          {project.demoUrl ? (
            <iframe
              className={styles.frame}
              src={project.demoUrl}
              title={`${t.browserLabel}: ${project.title}`}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          ) : (
            <div
              className={styles.placeholder}
              style={{ background: project.cover.background, color: project.cover.foreground }}
            >
              <span>{t.placeholder}</span>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
