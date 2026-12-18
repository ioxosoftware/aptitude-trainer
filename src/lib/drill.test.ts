import { pickDrill, pickPassage } from './drill';
import { mulberry32 } from './random';
import type { Attempt, MathQuestion, Passage } from '../data/types';

const mk = (id: string, topic: MathQuestion['topic'], difficulty: 1 | 2 | 3 = 1): MathQuestion => ({
  id, section: 'math', topic, difficulty, prompt: 'p', choices: ['a', 'b', 'c', 'd'], answer: 0, solution: 'solution',
});
const att = (questionId: string, correct: boolean, at: string): Attempt => ({ questionId, correct, chosen: 0, ms: 1, at, mode: 'drill' });

describe('drill picking', () => {
  const bank = [mk('linear-001', 'linear'), mk('linear-002', 'linear'), mk('linear-003', 'linear', 2), mk('series-001', 'series')];
  it('filters by topic and difficulty', () => {
    expect(pickDrill(bank, { topic: 'linear', difficulty: 'any', count: 10 }, []).map((q) => q.id).sort()).toEqual(['linear-001', 'linear-002', 'linear-003']);
    expect(pickDrill(bank, { topic: 'linear', difficulty: 2, count: 10 }, []).map((q) => q.id)).toEqual(['linear-003']);
  });
  it('prefers unseen, then missed, then oldest', () => {
    const attempts = [att('linear-001', true, '2026-01-01'), att('linear-002', false, '2026-01-02')];
    const ids = pickDrill(bank, { topic: 'linear', difficulty: 'any', count: 3 }, attempts, mulberry32(1)).map((q) => q.id);
    expect(ids).toEqual(['linear-003', 'linear-002', 'linear-001']);
  });
  it('picks the least practised passage', () => {
    const ps = [{ id: 'p01' }, { id: 'p02' }] as Passage[];
    expect(pickPassage(ps, [att('p01-q1', true, '2026-01-01')])?.id).toBe('p02');
  });
});
