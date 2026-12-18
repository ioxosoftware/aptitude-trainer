/** Predict the next term of a number series using a ranked list of common test patterns. */

const isInt = (n: number) => Math.abs(n - Math.round(n)) < 1e-9;
const diffs = (t: number[]) => t.slice(1).map((v, i) => v - t[i]);
const allEq = (a: number[]) => a.length > 0 && a.every((v) => Math.abs(v - a[0]) < 1e-9);

function arithmetic(t: number[]): number | null {
  const d = diffs(t);
  return allEq(d) ? t[t.length - 1] + d[0] : null;
}
function geometric(t: number[]): number | null {
  if (t.some((v) => v === 0)) return null;
  const r = t.slice(1).map((v, i) => v / t[i]);
  return allEq(r) && r[0] !== 1 ? t[t.length - 1] * r[0] : null;
}
function secondDiff(t: number[]): number | null {
  if (t.length < 4) return null;
  const d = diffs(t);
  const n = arithmetic(d);
  return n === null ? null : t[t.length - 1] + n;
}
function thirdDiff(t: number[]): number | null {
  if (t.length < 5) return null;
  const d = diffs(t);
  const n = secondDiff(d);
  return n === null ? null : t[t.length - 1] + n;
}
function diffsGeometric(t: number[]): number | null {
  if (t.length < 4) return null;
  const n = geometric(diffs(t));
  return n === null ? null : t[t.length - 1] + n;
}
function fibonacci(t: number[]): number | null {
  if (t.length < 4) return null;
  for (let i = 2; i < t.length; i++) if (t[i] !== t[i - 1] + t[i - 2]) return null;
  return t[t.length - 1] + t[t.length - 2];
}
function interleaved(t: number[]): number | null {
  if (t.length < 6) return null;
  const even = t.filter((_, i) => i % 2 === 0);
  const odd = t.filter((_, i) => i % 2 === 1);
  const nextIsEven = t.length % 2 === 0;
  const seq = nextIsEven ? even : odd;
  const other = nextIsEven ? odd : even;
  const okOther = arithmetic(other) !== null || geometric(other) !== null;
  if (!okOther) return null;
  return arithmetic(seq) ?? geometric(seq);
}
/** Two alternating operations: e.g. ×2, +3, ×2, +3 */
function alternatingOps(t: number[]): number | null {
  if (t.length < 5) return null;
  const steps = t.length - 1;
  const ops: Array<(v: number) => number> = [];
  for (let parity = 0; parity < 2; parity++) {
    const idx = [...Array(steps).keys()].filter((i) => i % 2 === parity);
    if (idx.length < 2) return null;
    const ds = idx.map((i) => t[i + 1] - t[i]);
    const rs = idx.map((i) => (t[i] === 0 ? NaN : t[i + 1] / t[i]));
    if (allEq(ds)) ops.push((v) => v + ds[0]);
    else if (allEq(rs) && Number.isFinite(rs[0])) ops.push((v) => v * rs[0]);
    else return null;
  }
  return ops[steps % 2](t[t.length - 1]);
}
/** t[n] = p*t[n-1] + q */
function affineRecurrence(t: number[]): number | null {
  if (t.length < 4) return null;
  const [a, b, c] = t;
  if (b === a) return null;
  const p = (c - b) / (b - a);
  const q = b - p * a;
  if (!isInt(p) || p === 1) return null;
  for (let i = 1; i < t.length; i++) if (Math.abs(t[i] - (p * t[i - 1] + q)) > 1e-9) return null;
  return p * t[t.length - 1] + q;
}
/** Consecutive perfect powers: 1, 8, 27, 64 or 16, 25, 36 */
function powers(t: number[]): number | null {
  for (const k of [2, 3]) {
    const roots = t.map((v) => Math.round(Math.sign(v) * Math.abs(v) ** (1 / k)));
    if (!roots.every((r, i) => r ** k === t[i])) continue;
    if (arithmetic(roots) !== null && roots[1] - roots[0] === 1) return (roots[roots.length - 1] + 1) ** k;
  }
  return null;
}
function primes(t: number[]): number | null {
  const isPrime = (n: number) => {
    if (n < 2 || !isInt(n)) return false;
    for (let k = 2; k * k <= n; k++) if (n % k === 0) return false;
    return true;
  };
  if (!t.every(isPrime)) return null;
  for (let i = 1; i < t.length; i++) for (let k = t[i - 1] + 1; k < t[i]; k++) if (isPrime(k)) return null;
  let n = t[t.length - 1] + 1;
  while (!isPrime(n)) n++;
  return n;
}

export const SERIES_PATTERNS: Array<[string, (t: number[]) => number | null]> = [
  ['arithmetic', arithmetic],
  ['geometric', geometric],
  ['second differences', secondDiff],
  ['fibonacci-like', fibonacci],
  ['alternating operations', alternatingOps],
  ['interleaved', interleaved],
  ['multiply-and-add', affineRecurrence],
  ['differences geometric', diffsGeometric],
  ['consecutive powers', powers],
  ['third differences', thirdDiff],
  ['primes', primes],
];

export function nextTerm(terms: number[]): { value: number; pattern: string } | null {
  for (const [pattern, fn] of SERIES_PATTERNS) {
    const v = fn(terms);
    if (v !== null && Number.isFinite(v)) return { value: v, pattern };
  }
  return null;
}
