export const DAY_MS = 86_400_000;

/** Local calendar date as YYYY-MM-DD. */
export function dayKey(d: Date | string = new Date()): string {
  const x = typeof d === 'string' ? new Date(d) : d;
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const day = String(x.getDate()).padStart(2, '0');
  return `${x.getFullYear()}-${m}-${day}`;
}

/** Whole calendar days from `from` to `to` (both YYYY-MM-DD or Date). */
export function daysBetween(from: Date | string, to: Date | string): number {
  const a = new Date(dayKey(from) + 'T00:00:00');
  const b = new Date(dayKey(to) + 'T00:00:00');
  return Math.round((b.getTime() - a.getTime()) / DAY_MS);
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export const formatClock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
