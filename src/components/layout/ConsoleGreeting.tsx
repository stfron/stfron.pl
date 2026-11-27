'use client';

import { useEffect } from 'react';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';

let greeted = false;

/** One-time styled hello for people who open the browser console. */
export function ConsoleGreeting() {
  useEffect(() => {
    if (greeted) return;
    greeted = true;
    const t = getDictionary().console;
    console.log(
      `%c${t.command}%c\n${t.who}\n${t.peek} ${site.links.repo}`,
      'color:#2F4BFF;font-weight:700;font-size:14px;font-family:monospace',
      'color:inherit;font-weight:400;font-size:12px;font-family:monospace',
    );
  }, []);

  return null;
}
