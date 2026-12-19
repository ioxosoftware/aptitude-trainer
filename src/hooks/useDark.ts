import { useEffect, useState } from 'react';

export function useDark(): boolean {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const obs = new MutationObserver(() => setDark(document.documentElement.classList.contains('dark')));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

/**
 * Chart colours come from the monochrome theme tokens (ioxosoftware standard): series are told apart by
 * lightness and line style (solid vs dashed) plus a legend and direct labels — never by hue alone.
 */
export function chartColors(_dark?: boolean) {
  return { s1: 'var(--chart-1)', s2: 'var(--chart-3)', text: 'var(--muted-foreground)', grid: 'var(--border)', surface: 'var(--popover)' };
}
