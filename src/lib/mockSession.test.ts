import { createMockSession, finalizeMock, readingIds } from './mockSession';
import { mulberry32 } from './random';
import { MATH, PASSAGES, getQuestion } from '../data/bank';

describe('mock session', () => {
  it('creates a session and scores unanswered questions as wrong', () => {
    const s = createMockSession(MATH, PASSAGES, [], 1_000_000, mulberry32(1));
    expect(s.mathIds.length).toBe(Math.min(33, MATH.length));
    const first = getQuestion(s.mathIds[0])!;
    s.answers[first.id] = first.answer;
    const { record, attempts } = finalizeMock({ ...s, phase: 'done' }, getQuestion, 2_000_000);
    expect(record.mathCorrect).toBe(1);
    expect(attempts).toHaveLength(s.mathIds.length + readingIds(s).length);
    expect(attempts.filter((a) => a.correct)).toHaveLength(1);
  });
});
