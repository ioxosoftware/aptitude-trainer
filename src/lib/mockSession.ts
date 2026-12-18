import type { Attempt, MathQuestion, Passage, Question } from '../data/types';
import type { MockRecord, MockSession } from '../store/types';
import { assembleMath, assembleReading, MOCK } from './mock';
import { defaultRng, type Rng } from './random';

export function recentMockUsage(mocks: MockRecord[], lastN = 2): { questions: Set<string>; passages: Set<string> } {
  const recent = mocks.slice(-lastN);
  return {
    questions: new Set(recent.flatMap((m) => m.mathIds)),
    passages: new Set(recent.flatMap((m) => m.passageIds)),
  };
}

export function createMockSession(math: MathQuestion[], passages: Passage[], history: MockRecord[], now: number, rng: Rng = defaultRng): MockSession {
  const used = recentMockUsage(history);
  return {
    id: `mock-${now}`,
    startedAt: new Date(now).toISOString(),
    phase: 'math',
    mathIds: assembleMath(math, used.questions, rng).map((q) => q.id),
    readingBlocks: assembleReading(passages, used.passages, rng),
    answers: {},
    flagged: [],
    timeSpent: {},
    phaseStartedAt: now,
  };
}

export const readingIds = (s: Pick<MockSession, 'readingBlocks'>) => s.readingBlocks.flatMap((b) => b.questionIds);

export function sectionLimit(phase: 'math' | 'reading'): number {
  return phase === 'math' ? MOCK.mathMs : MOCK.readingMs;
}

/** Build the permanent record plus one Attempt per question (unanswered count as wrong). */
export function finalizeMock(s: MockSession, lookup: (id: string) => Question | undefined, now: number): { record: MockRecord; attempts: Attempt[] } {
  const rIds = readingIds(s);
  const at = new Date(now).toISOString();
  const attempts: Attempt[] = [...s.mathIds, ...rIds].flatMap((id) => {
    const q = lookup(id);
    if (!q) return [];
    const chosen = s.answers[id] ?? null;
    return [{ questionId: id, correct: chosen === q.answer, chosen, ms: Math.round(s.timeSpent[id] ?? 0), at, mode: 'mock' as const }];
  });
  const correctIn = (ids: string[]) => ids.filter((id) => lookup(id)?.answer === s.answers[id]).length;
  const mathEnd = s.mathEndedAt ?? now;
  const readingStart = s.phase === 'reading' || s.phase === 'done' ? s.phaseStartedAt : now;
  return {
    attempts,
    record: {
      id: s.id,
      at,
      mathIds: s.mathIds,
      readingIds: rIds,
      passageIds: s.readingBlocks.map((b) => b.passageId),
      answers: s.answers,
      timeSpent: s.timeSpent,
      mathCorrect: correctIn(s.mathIds),
      readingCorrect: correctIn(rIds),
      mathTotal: s.mathIds.length,
      readingTotal: rIds.length,
      mathMs: Math.min(MOCK.mathMs, mathEnd - new Date(s.startedAt).getTime()),
      readingMs: Math.min(MOCK.readingMs, (s.readingEndedAt ?? now) - readingStart),
    },
  };
}
