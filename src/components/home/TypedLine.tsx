'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { typingLoop, type TypingMistake } from '@/lib/typing';

/**
 * Typing / erasing animation of the hero's first line. Hidden from screen
 * readers: the heading carries all phrases as visually hidden text. With
 * reduced motion the first phrase stays put.
 */
export function TypedLine({
  phrases,
  mistake,
  className,
  caretClassName,
}: {
  phrases: readonly string[];
  mistake?: TypingMistake;
  className?: string;
  caretClassName?: string;
}) {
  const reduced = useReducedMotion();
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    if (reduced) return;
    const steps = typingLoop(phrases, mistake);
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const step = steps.next().value;
      if (!step) return;
      timer = setTimeout(() => {
        setText(step.text);
        tick();
      }, step.delay);
    };
    // Start from an empty line.
    timer = setTimeout(() => {
      setText('');
      tick();
    }, 600);
    return () => clearTimeout(timer);
  }, [reduced, phrases, mistake]);

  const shown = reduced || text === null ? phrases[0] : text;

  return (
    <span className={className} aria-hidden="true">
      {shown}
      <span className={caretClassName} data-static={reduced || undefined} />
    </span>
  );
}
