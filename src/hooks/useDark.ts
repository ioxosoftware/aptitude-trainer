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

/** Validated chart palette (dataviz default slots 1–2), selected per mode. */
export function chartColors(dark: boolean) {
  return dark
    ? { s1: '#338ced', s2: '#e76624', text: '#9c9c9c', grid: '#333333', surface: '#0f172a' }
    : { s1: '#257de0', s2: '#f47230', text: '#666666', grid: '#e5e5e5', surface: '#ffffff' };
}
