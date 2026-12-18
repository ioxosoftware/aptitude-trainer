import { useEffect, useRef } from 'react';

/** Global keyboard shortcuts (ignored while typing in inputs). */
export function useKeys(handler: (e: KeyboardEvent) => void, enabled = true) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    if (!enabled) return;
    const fn = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      ref.current(e);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [enabled]);
}

/** Maps 1–4 / A–D (and a–d) to a choice index, else null. */
export function choiceFromKey(key: string): number | null {
  const i = '1234'.indexOf(key);
  if (i >= 0) return i;
  const j = 'abcd'.indexOf(key.toLowerCase());
  return j >= 0 ? j : null;
}
