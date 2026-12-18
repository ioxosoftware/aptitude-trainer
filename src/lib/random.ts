/** Small seeded PRNG so selection logic is testable. */
export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const defaultRng: Rng = Math.random;

export function shuffle<T>(items: readonly T[], rng: Rng = defaultRng): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const randInt = (lo: number, hi: number, rng: Rng = defaultRng) => lo + Math.floor(rng() * (hi - lo + 1));
export const pick = <T,>(items: readonly T[], rng: Rng = defaultRng): T => items[Math.floor(rng() * items.length)];

/** Weighted sample without replacement. */
export function weightedSample<T>(items: readonly T[], n: number, weight: (t: T) => number, rng: Rng = defaultRng): T[] {
  const pool = items.map((item) => ({ item, w: Math.max(0, weight(item)) }));
  const out: T[] = [];
  while (out.length < n && pool.length) {
    const total = pool.reduce((s, p) => s + p.w, 0);
    let r = rng() * total;
    let idx = pool.findIndex((p) => (r -= p.w) < 0);
    if (idx < 0 || total === 0) idx = Math.floor(rng() * pool.length);
    out.push(pool[idx].item);
    pool.splice(idx, 1);
  }
  return out;
}
