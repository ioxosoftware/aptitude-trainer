/** Key points of curves inside a window: roots, y-intercept, turning points, intersections. */

export interface KeyPoint {
  x: number;
  y: number;
  kind: 'root' | 'y-intercept' | 'max' | 'min' | 'intersection';
}

const finite = (v: number) => Number.isFinite(v);

function bisect(h: (x: number) => number, lo: number, hi: number): number {
  let flo = h(lo);
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const fm = h(mid);
    if (!finite(fm)) return NaN;
    if (Math.sign(fm) === Math.sign(flo)) {
      lo = mid;
      flo = fm;
    } else hi = mid;
  }
  return (lo + hi) / 2;
}

/** True when h is (numerically) zero at every sample — e.g. f − g for two identical curves. */
export function identicallyZero(h: (x: number) => number, x0: number, x1: number, n = 200): boolean {
  let seen = 0;
  for (let i = 0; i <= n; i++) {
    const y = h(x0 + ((x1 - x0) * i) / n);
    if (!finite(y)) continue;
    if (Math.abs(y) > 1e-9) return false;
    seen++;
  }
  return seen > n / 2;
}

/** Zeros of h on [x0, x1]: sign changes (excluding poles) plus touching zeros found as |h| minima ≈ 0. */
export function zeros(h: (x: number) => number, x0: number, x1: number, n = 800): number[] {
  if (identicallyZero(h, x0, x1)) return []; // the zero set is the whole interval, not points
  const out: number[] = [];
  const dx = (x1 - x0) / n;
  let px = x0;
  let py = h(px);
  for (let i = 1; i <= n; i++) {
    const x = x0 + i * dx;
    const y = h(x);
    if (finite(py) && finite(y)) {
      if (py === 0) out.push(px);
      else if (Math.sign(py) !== Math.sign(y) && y !== 0) {
        const r = bisect(h, px, x);
        const scale = Math.max(1, Math.abs(py), Math.abs(y));
        if (finite(r) && Math.abs(h(r)) < 1e-6 * scale) out.push(r); // a pole also flips sign, but h(r) isn't ~0
      }
    }
    px = x;
    py = y;
  }
  // double roots (touching the axis): local minima of |h| that are ~0
  for (const t of turning(h, x0, x1, n)) if (Math.abs(t.y) < 1e-7 && !out.some((r) => Math.abs(r - t.x) < dx)) out.push(t.x);
  return out.sort((a, b) => a - b);
}

/** Local maxima / minima (slope changes sign). */
export function turning(f: (x: number) => number, x0: number, x1: number, n = 800): { x: number; y: number; kind: 'max' | 'min' }[] {
  const out: { x: number; y: number; kind: 'max' | 'min' }[] = [];
  const dx = (x1 - x0) / n;
  const d = (x: number) => (f(x + dx * 1e-3) - f(x - dx * 1e-3)) / (dx * 2e-3);
  let pd = d(x0);
  for (let i = 1; i <= n; i++) {
    const x = x0 + i * dx;
    const dd = d(x);
    if (finite(pd) && finite(dd) && pd !== 0 && Math.sign(pd) !== Math.sign(dd)) {
      const xr = bisect(d, x - dx, x);
      const y = f(xr);
      // ignore corners of |x| style functions only if derivative jumps hugely? keep them: |x| has a real min
      if (finite(y)) out.push({ x: xr, y, kind: pd > 0 ? 'max' : 'min' });
    }
    pd = dd;
  }
  return out;
}

/** Pairs of curves (by index) that are the same curve on the window. */
export function coincident(fs: ((x: number) => number)[], x0: number, x1: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < fs.length; i++)
    for (let j = i + 1; j < fs.length; j++) if (identicallyZero((x) => fs[i](x) - fs[j](x), x0, x1)) out.push([i, j]);
  return out;
}

export function keyPoints(fs: ((x: number) => number)[], x0: number, x1: number): KeyPoint[] {
  const pts: KeyPoint[] = [];
  for (const f of fs) {
    for (const r of zeros(f, x0, x1)) pts.push({ x: r, y: 0, kind: 'root' });
    if (x0 <= 0 && x1 >= 0 && finite(f(0))) pts.push({ x: 0, y: f(0), kind: 'y-intercept' });
    for (const t of turning(f, x0, x1)) pts.push(t);
  }
  for (let i = 0; i < fs.length; i++)
    for (let j = i + 1; j < fs.length; j++) {
      const f = fs[i];
      const g = fs[j];
      for (const r of zeros((x) => f(x) - g(x), x0, x1)) pts.push({ x: r, y: f(r), kind: 'intersection' });
    }
  return pts;
}

/** Round for display: kill float noise like 2.9999999 → 3. */
export function nice(v: number): string {
  const r = Math.round(v * 1000) / 1000;
  return Object.is(r, -0) ? '0' : String(r);
}
