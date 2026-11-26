'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

/**
 * True when the visitor asked for less motion: either in the OS
 * (prefers-reduced-motion) or with the "Bez animacji" switch, which sets
 * data-motion="reduce" on <html>.
 */
function getSnapshot() {
  return window.matchMedia(QUERY).matches || document.documentElement.dataset.motion === 'reduce';
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-motion'],
  });
  return () => {
    media.removeEventListener('change', onChange);
    observer.disconnect();
  };
}

export function useReducedMotion() {
  // On the server we render the static (reduced) variant.
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
