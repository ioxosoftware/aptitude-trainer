import type { Attempt, MathQuestion, MathTopic, Passage } from '../data/types';
import { defaultRng, shuffle, type Rng } from './random';

export interface DrillOptions {
  topic: MathTopic | 'mixed';
  difficulty: 1 | 2 | 3 | 'any';
  count: number;
}

/** Choose drill questions: never-seen first, then ones missed most recently, then least recently seen. */
export function pickDrill(bank: MathQuestion[], opts: DrillOptions, attempts: Attempt[], rng: Rng = defaultRng): MathQuestion[] {
  const pool = bank.filter((q) => (opts.topic === 'mixed' || q.topic === opts.topic) && (opts.difficulty === 'any' || q.difficulty === opts.difficulty));
  const last = new Map<string, Attempt>();
  for (const a of attempts) last.set(a.questionId, a);
  const rank = (q: MathQuestion) => {
    const a = last.get(q.id);
    if (!a) return 0;
    if (!a.correct) return 1;
    return 2 + new Date(a.at).getTime() / 1e13; // older first
  };
  const shuffled = shuffle(pool, rng);
  return shuffled.sort((a, b) => rank(a) - rank(b)).slice(0, opts.count);
}

/** Least-practiced passage first (ties broken randomly). */
export function pickPassage(passages: Passage[], attempts: Attempt[], rng: Rng = defaultRng): Passage | undefined {
  const seen = new Map<string, number>();
  for (const a of attempts) {
    const pid = a.questionId.split('-')[0];
    seen.set(pid, (seen.get(pid) ?? 0) + 1);
  }
  return shuffle(passages, rng).sort((a, b) => (seen.get(a.id) ?? 0) - (seen.get(b.id) ?? 0))[0];
}
