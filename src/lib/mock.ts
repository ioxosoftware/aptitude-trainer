import type { MathQuestion, MathTopic, Passage } from '../data/types';
import { MATH_TOPICS } from '../data/types';
import { defaultRng, shuffle, weightedSample, type Rng } from './random';

export const MOCK = {
  mathCount: 33,
  mathMs: 46 * 60_000,
  readingCount: 36,
  readingMs: 51 * 60_000,
  breakMs: 10 * 60_000,
} as const;

export const DIFFICULTY_WEIGHT = { 1: 1, 2: 2.5, 3: 1 } as const;

/** Split `total` across topics as evenly as possible; topics with fewer questions get what they have. */
export function topicQuotas(available: Record<MathTopic, number>, total: number, rng: Rng = defaultRng): Record<MathTopic, number> {
  const quotas = Object.fromEntries(MATH_TOPICS.map((t) => [t, 0])) as Record<MathTopic, number>;
  let remaining = Math.min(total, MATH_TOPICS.reduce((s, t) => s + available[t], 0));
  while (remaining > 0) {
    const open = shuffle(MATH_TOPICS.filter((t) => quotas[t] < available[t]), rng).sort((a, b) => quotas[a] - quotas[b]);
    const t = open[0];
    quotas[t]++;
    remaining--;
  }
  return quotas;
}

/**
 * Draw math questions proportionally across topics, weighted toward difficulty 2,
 * preferring questions not used in recent mocks.
 */
export function assembleMath(bank: MathQuestion[], recentlyUsed: Set<string>, rng: Rng = defaultRng, count: number = MOCK.mathCount): MathQuestion[] {
  const byTopic = Object.fromEntries(MATH_TOPICS.map((t) => [t, bank.filter((q) => q.topic === t)])) as Record<MathTopic, MathQuestion[]>;
  const quotas = topicQuotas(Object.fromEntries(MATH_TOPICS.map((t) => [t, byTopic[t].length])) as Record<MathTopic, number>, count, rng);
  const picked: MathQuestion[] = [];
  for (const t of MATH_TOPICS) {
    const fresh = byTopic[t].filter((q) => !recentlyUsed.has(q.id));
    const stale = byTopic[t].filter((q) => recentlyUsed.has(q.id));
    const w = (q: MathQuestion) => DIFFICULTY_WEIGHT[q.difficulty];
    const first = weightedSample(fresh, quotas[t], w, rng);
    picked.push(...first, ...weightedSample(stale, quotas[t] - first.length, w, rng));
  }
  // Order roughly like the real test: mixed topics, easier first within a shuffle.
  return shuffle(picked, rng).sort((a, b) => a.difficulty - b.difficulty);
}

export interface ReadingBlock {
  passageId: string;
  questionIds: string[];
}

/** Choose passages (fresh first) until `count` questions; the last passage is trimmed if needed. */
export function assembleReading(passages: Passage[], recentlyUsed: Set<string>, rng: Rng = defaultRng, count: number = MOCK.readingCount): ReadingBlock[] {
  const ordered = [
    ...shuffle(passages.filter((p) => !recentlyUsed.has(p.id)), rng),
    ...shuffle(passages.filter((p) => recentlyUsed.has(p.id)), rng),
  ];
  const blocks: ReadingBlock[] = [];
  let n = 0;
  for (const p of ordered) {
    if (n >= count) break;
    const take = p.questions.slice(0, count - n).map((q) => q.id);
    blocks.push({ passageId: p.id, questionIds: take });
    n += take.length;
  }
  return blocks;
}

/** How far ahead/behind pace you are. Positive = behind by that many questions. */
export function paceDelta(answered: number, total: number, elapsedMs: number, limitMs: number): number {
  const expected = (elapsedMs / limitMs) * total;
  return Math.floor(expected - answered);
}

export interface SectionScore {
  correct: number;
  total: number;
  pct: number;
}

export function scoreSection(answers: (number | null)[], keys: number[]): SectionScore {
  const correct = keys.filter((k, i) => answers[i] === k).length;
  return { correct, total: keys.length, pct: keys.length ? correct / keys.length : 0 };
}
