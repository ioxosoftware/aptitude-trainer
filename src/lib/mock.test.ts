import { assembleMath, assembleReading, paceDelta, scoreSection, topicQuotas } from './mock';
import { mulberry32 } from './random';
import { MATH_TOPICS, type MathQuestion, type MathTopic, type Passage } from '../data/types';

function fakeBank(perTopic: number): MathQuestion[] {
  return MATH_TOPICS.flatMap((topic) =>
    Array.from({ length: perTopic }, (_, i) => ({
      id: `${topic}-${String(i).padStart(3, '0')}`,
      section: 'math' as const,
      topic,
      difficulty: ((i % 3) + 1) as 1 | 2 | 3,
      prompt: 'p',
      choices: ['a', 'b', 'c', 'd'] as [string, string, string, string],
      answer: 0 as const,
      solution: 'solution text',
    })),
  );
}

describe('mock assembly', () => {
  it('splits 33 questions across 10 topics as 3 or 4 each', () => {
    const avail = Object.fromEntries(MATH_TOPICS.map((t) => [t, 30])) as Record<MathTopic, number>;
    const q = topicQuotas(avail, 33, mulberry32(1));
    const vals = Object.values(q);
    expect(vals.reduce((a, b) => a + b, 0)).toBe(33);
    expect(Math.min(...vals)).toBe(3);
    expect(Math.max(...vals)).toBe(4);
  });

  it('draws 33 unique questions, every topic represented, more difficulty 2 than others', () => {
    const bank = fakeBank(30);
    let d2 = 0;
    let d1 = 0;
    for (let s = 0; s < 20; s++) {
      const qs = assembleMath(bank, new Set(), mulberry32(s));
      expect(qs).toHaveLength(33);
      expect(new Set(qs.map((q) => q.id)).size).toBe(33);
      expect(new Set(qs.map((q) => q.topic)).size).toBe(10);
      d2 += qs.filter((q) => q.difficulty === 2).length;
      d1 += qs.filter((q) => q.difficulty === 1).length;
    }
    expect(d2).toBeGreaterThan(d1);
  });

  it('avoids recently used questions when fresh ones exist', () => {
    const bank = fakeBank(10);
    const first = assembleMath(bank, new Set(), mulberry32(3));
    const second = assembleMath(bank, new Set(first.map((q) => q.id)), mulberry32(4));
    const overlap = second.filter((q) => first.some((f) => f.id === q.id));
    expect(overlap).toHaveLength(0);
  });

  it('builds 36 reading questions from fresh passages first', () => {
    const passages: Passage[] = Array.from({ length: 10 }, (_, i) => ({
      id: `p${String(i).padStart(2, '0')}`,
      title: 't',
      text: 'x',
      wordCount: 300,
      questions: Array.from({ length: 6 }, (_, j) => ({
        id: `p${i}-q${j}`,
        section: 'reading' as const,
        skill: 'detail' as const,
        prompt: 'p',
        choices: ['a', 'b', 'c', 'd'] as [string, string, string, string],
        answer: 0 as const,
        explanation: 'e',
        evidence: 'x',
      })),
    }));
    const recent = new Set(['p00', 'p01', 'p02', 'p03']);
    const blocks = assembleReading(passages, recent, mulberry32(2));
    expect(blocks.flatMap((b) => b.questionIds)).toHaveLength(36);
    expect(blocks).toHaveLength(6);
    expect(blocks.every((b) => !recent.has(b.passageId))).toBe(true);
  });

  it('computes pace and scores', () => {
    expect(paceDelta(5, 33, 23 * 60_000, 46 * 60_000)).toBe(11);
    expect(paceDelta(20, 33, 23 * 60_000, 46 * 60_000)).toBeLessThan(0);
    expect(scoreSection([0, 1, null], [0, 2, 1])).toEqual({ correct: 1, total: 3, pct: 1 / 3 });
  });
});
