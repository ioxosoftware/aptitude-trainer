import { verifyMath, computeExpected } from './mathVerify';
import { choiceNumbers, choiceInequality } from './numeric';
import { nextTerm } from './series';
import { answerBalance, verifyPassage } from './readingVerify';
import type { MathQuestion, Passage } from '../../data/types';

const q = (over: Partial<MathQuestion>): MathQuestion => ({
  id: 'expr-999', section: 'math', topic: 'expressions', difficulty: 1,
  prompt: 'prompt', choices: ['$1$', '$2$', '$3$', '$4$'], answer: 0, solution: 'a solution', ...over,
});

describe('choice parsing', () => {
  it.each([
    ['$-4$', [-4]],
    ['$\\frac{3}{2}$', [1.5]],
    ['$-\\frac{1}{4}$', [-0.25]],
    ['$x = 2$ and $x = -3$', [2, -3]],
    ['$(3, -1)$', [3, -1]],
    ['\\$1,200', [1200]],
    ['$15\\%$', [15]],
    ['$2\\sqrt{3}$', [2 * Math.sqrt(3)]],
    ['$3 \\pm \\sqrt{2}$', [3 + Math.SQRT2, 3 - Math.SQRT2]],
    ['$f(x) = 7$', [7]],
    ['$1{,}600$', [1600]],
    ['$5\\frac{7}{8}$', [5.875]],
    ['$\\sqrt[3]{27}$', [3]],
    ['$2\\sqrt[3]{-8}$', [-4]],
    ['$-2\\frac{1}{4}$', [-2.25]],
  ])('%s', (input, expected) => {
    const got = choiceNumbers(input)!;
    expect(got).toHaveLength(expected.length);
    got.forEach((v, i) => expect(v).toBeCloseTo(expected[i], 9));
  });

  it('parses inequalities either way round', () => {
    expect(choiceInequality('$x > 4$')).toEqual({ op: '>', value: 4 });
    expect(choiceInequality('$x \\le -2$')).toEqual({ op: '<=', value: -2 });
    expect(choiceInequality('$3 < x$')).toEqual({ op: '>', value: 3 });
  });
});

describe('series patterns', () => {
  it.each([
    [[7, 10, 15, 22, 31], 42],
    [[3, 6, 12, 24], 48],
    [[2, 5, 8, 11], 14],
    [[1, 1, 2, 3, 5, 8], 13],
    [[2, 4, 7, 14, 17], 34],
    [[1, 10, 2, 20, 3, 30], 4],
    [[2, 3, 5, 9, 17], 33],
    [[2, 3, 5, 7, 11], 13],
    [[1, 8, 27, 64], 125],
  ])('%j -> %d', (terms, next) => {
    expect(nextTerm(terms)?.value).toBe(next);
  });
});

describe('verifyMath', () => {
  it('passes a correct key', () => {
    const r = verifyMath(q({ choices: ['$17$', '$9$', '$-7$', '$13$'], answer: 0, verify: { kind: 'evaluate', expr: '3x^2-2x+1', vars: { x: -2 } } }));
    expect(r.status).toBe('pass');
  });
  it('catches a wrong key', () => {
    const r = verifyMath(q({ choices: ['$17$', '$9$', '$-7$', '$13$'], answer: 1, verify: { kind: 'evaluate', expr: '3x^2-2x+1', vars: { x: -2 } } }));
    expect(r.status).toBe('fail');
  });
  it('catches a duplicate correct distractor', () => {
    const r = verifyMath(q({ choices: ['$\\frac{1}{2}$', '$0.5$', '$2$', '$3$'], answer: 0, verify: { kind: 'evaluate', expr: '1/2' } }));
    expect(r.messages.join()).toMatch(/also equals/);
  });
  it('checks expression equivalence including implicit multiplication', () => {
    const r = verifyMath(q({ choices: ['$x(x+1)$', '$x^2+1$', '$2x$', '$x^2-x$'], answer: 0, verify: { kind: 'equivalent', expr: 'x^2+x' } }));
    expect(r.status).toBe('pass');
  });
  it('solves inequalities and flips direction on negative coefficients', () => {
    expect(computeExpected({ kind: 'inequality', inequality: '-2x + 3 < 9' })).toEqual({ type: 'ineq', ineq: { op: '>', value: -3 } });
  });
  it('solves proportions with the unknown in a denominator', () => {
    expect(computeExpected({ kind: 'solveLinear', equation: '15/6 = 40/w', variable: 'w' })).toEqual({ type: 'numbers', values: [16], ordered: true });
  });
  it('solves systems and inverses', () => {
    expect(computeExpected({ kind: 'system', eqs: ['x+y=10', 'x-y=4'], ask: 'pair' })).toEqual({ type: 'numbers', values: [7, 3], ordered: true });
    expect(computeExpected({ kind: 'inverse', f: '3x-6', at: 9 })).toEqual({ type: 'numbers', values: [5], ordered: true });
  });
  it('flags calculator-level arithmetic', () => {
    const r = verifyMath(q({ choices: ['$1$', '$2$', '$3$', '$4$'], verify: { kind: 'evaluate', expr: '1234*56' } }));
    expect(r.messages.join()).toMatch(/no-calculator/);
  });
  it('reads a letter right before a root as multiplication', () => {
    const r = verifyMath(q({ choices: ['$3x\\sqrt{3x}$', '$3\\sqrt{x}$', '$9x$', '$x\\sqrt{3}$'], answer: 0, verify: { kind: 'equivalent', expr: 'sqrt(27x^3)' } }));
    expect(r.messages).toEqual([]);
  });
  it('supports abs() in specs', () => {
    expect(verifyMath(q({ choices: ['$7$', '$-7$', '$1$', '$13$'], answer: 0, verify: { kind: 'evaluate', expr: 'abs(2x-3)', vars: { x: -2 } } })).status).toBe('pass');
  });
  it('reports unverified questions', () => {
    expect(verifyMath(q({})).status).toBe('unverified');
  });
});

describe('reading checks', () => {
  const text = Array.from({ length: 260 }, (_, i) => `word${i}`).join(' ') + ' The bridge opened in 1932.';
  const p: Passage = {
    id: 'p99', title: 'T', text, wordCount: 265,
    questions: [{ id: 'p99-q1', section: 'reading', skill: 'detail', prompt: 'When?', choices: ['1932', '1931', '1930', '1929'], answer: 0, explanation: 'Stated directly.', evidence: 'opened in 1932' }],
  };
  it('accepts exact evidence', () => expect(verifyPassage(p)).toEqual([]));
  it('rejects evidence that is not in the text', () => {
    const bad = { ...p, questions: [{ ...p.questions[0], evidence: 'opened in 1933' }] };
    expect(verifyPassage(bad)[0].message).toMatch(/evidence/);
  });
  it('flags unbalanced answer letters', () => {
    expect(answerBalance([0, 0, 0, 1, 2, 3]).over).toEqual(['A']);
  });
});
