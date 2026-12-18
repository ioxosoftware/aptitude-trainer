import { defaultRng, pick, randInt, shuffle, type Rng } from './random';

/** Procedurally generated no-calculator arithmetic for the 5-minute warmup. */
export interface WarmupItem {
  prompt: string; // KaTeX-enabled
  choices: string[];
  answer: number;
}

interface Raw {
  prompt: string;
  value: number;
  /** common-mistake values */
  traps: number[];
  /** display as fraction a/b if set */
  fmt?: (v: number) => string;
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

function fracStr(n: number, d: number): string {
  const g = gcd(n, d);
  n /= g;
  d /= g;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (d === 1) return `$${n}$`;
  return `$${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}$`;
}

const generators: Array<(rng: Rng) => Raw> = [
  (rng) => {
    const a = randInt(-15, 15, rng);
    const b = randInt(2, 15, rng);
    return { prompt: `$${a} - (-${b})$`, value: a + b, traps: [a - b, -a - b, -(a + b)] };
  },
  (rng) => {
    const a = randInt(-12, -2, rng);
    const b = randInt(-9, 9, rng) || 3;
    return { prompt: `$(${a})(${b})$`, value: a * b, traps: [-a * b, a + b, a * b + (b > 0 ? 10 : -10)] };
  },
  (rng) => {
    const a = randInt(12, 98, rng);
    const b = randInt(3, 9, rng);
    return { prompt: `$${a} \\times ${b}$`, value: a * b, traps: [a * b + 10, a * b - 10, a * b + b] };
  },
  (rng) => {
    const p = pick([10, 20, 25, 50, 75, 5, 15], rng);
    const base = pick([20, 40, 60, 80, 120, 200, 240], rng);
    const v = (p * base) / 100;
    return { prompt: `$${p}\\%$ of $${base}$`, value: v, traps: [v * 10, v / 2, base - v] };
  },
  (rng) => {
    const n = randInt(2, 15, rng);
    return { prompt: `$\\sqrt{${n * n}}$`, value: n, traps: [n + 1, n - 1, (n * n) / 2] };
  },
  (rng) => {
    const b = randInt(2, 5, rng);
    const e = b === 2 ? randInt(3, 6, rng) : randInt(2, 3, rng);
    const v = b ** e;
    return { prompt: `$${b}^${e}$`, value: v, traps: [b * e, v + b, b ** (e - 1)] };
  },
  (rng) => {
    const a = randInt(2, 9, rng);
    const b = randInt(2, 9, rng);
    const c = randInt(2, 9, rng);
    return { prompt: `$${a} + ${b} \\times ${c}$`, value: a + b * c, traps: [(a + b) * c, a * b + c, a + b + c] };
  },
  (rng) => {
    const d1 = pick([2, 3, 4, 5, 6], rng);
    const d2 = pick([2, 3, 4, 5, 6, 8].filter((x) => x !== d1), rng);
    const n1 = randInt(1, d1 - 1, rng);
    const n2 = randInt(1, d2 - 1, rng);
    const num = n1 * d2 + n2 * d1;
    const den = d1 * d2;
    return {
      prompt: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}$`,
      value: num / den,
      traps: [(n1 + n2) / (d1 + d2), (n1 * n2) / den, (num + 1) / den],
      fmt: (v) => {
        // represent v as fraction over den
        const n = Math.round(v * den * (d1 + d2));
        return fracStr(n, den * (d1 + d2));
      },
    };
  },
  (rng) => {
    const a = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5], rng);
    const b = randInt(2, 9, rng);
    const v = Math.round(a * b * 100) / 100;
    return { prompt: `$${a} \\times ${b}$`, value: v, traps: [v * 10, Math.round((v / 10) * 100) / 100, Math.round((a + b) * 100) / 100] };
  },
  (rng) => {
    const x = randInt(-6, 6, rng);
    const a = randInt(2, 5, rng);
    const b = randInt(-9, 9, rng);
    return { prompt: `If $x = ${x}$, then $${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = $`, value: a * x + b, traps: [a * x - b, -a * x + b, a + x + b] };
  },
];

export function makeWarmupItem(rng: Rng = defaultRng): WarmupItem {
  const raw = pick(generators, rng)(rng);
  const fmt = raw.fmt ?? ((v: number) => `$${Number.isInteger(v) ? v : Number(v.toFixed(2))}$`);
  const correct = fmt(raw.value);
  const distractors: string[] = [];
  const candidates = [...raw.traps, raw.value + 1, raw.value - 1, raw.value + 2, raw.value * 2];
  for (const t of candidates) {
    const s = fmt(t);
    if (s !== correct && !distractors.includes(s) && Number.isFinite(t)) distractors.push(s);
    if (distractors.length === 3) break;
  }
  const choices = shuffle([correct, ...distractors], rng);
  return { prompt: raw.prompt, choices, answer: choices.indexOf(correct) };
}

export const WARMUP_MS = 5 * 60_000;
