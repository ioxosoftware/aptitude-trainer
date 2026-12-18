import { MATH, PASSAGES, READING } from '../src/data/bank';
import { mathQuestionSchema, passageSchema } from '../src/data/schema';
import { verifyMath } from '../src/lib/verify/mathVerify';
import { answerBalance, verifyPassage } from '../src/lib/verify/readingVerify';

describe('question bank', () => {
  it('every math question matches the schema', () => {
    for (const q of MATH) expect(mathQuestionSchema.safeParse(q).success, q.id).toBe(true);
  });
  it('ids are unique', () => {
    const ids = [...MATH, ...READING].map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('every math answer key verifies (0 failures)', () => {
    const failures = MATH.map(verifyMath).filter((r) => r.status === 'fail');
    expect(failures.map((f) => `${f.id}: ${f.messages.join('; ')}`)).toEqual([]);
  });
  it('at least 90% of math questions have a verify spec', () => {
    const withSpec = MATH.filter((q) => q.verify).length;
    expect(withSpec / MATH.length).toBeGreaterThanOrEqual(0.9);
  });
  it('passages match the schema and pass evidence checks', () => {
    for (const p of PASSAGES) expect(passageSchema.safeParse(p).success, p.id).toBe(true);
    expect(PASSAGES.flatMap(verifyPassage)).toEqual([]);
  });
  it('reading answer letters are balanced (no letter over 35%) once the bank is large', () => {
    if (READING.length < 20) return;
    expect(answerBalance(READING.map((q) => q.answer)).over).toEqual([]);
  });
});
