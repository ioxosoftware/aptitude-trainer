import { evaluate as mjs } from 'mathjs';
import { evaluate, freeVars, parseExpr, calledFns } from './expr';
import { mulberry32 } from '../random';

const ev = (src: string, scope: Record<string, number> = {}, fns: string[] = [], impl: Record<string, (x: number) => number> = {}) =>
  evaluate(parseExpr(src, fns), scope, impl);

describe('graph expression compiler', () => {
  it.each([
    ['2x^2 - 3x + 1', { x: 3 }, 10],
    ['a(x - h)^2 + k', { x: 4, a: 2, h: 1, k: -5 }, 13],
    ['|x - 4|', { x: 1 }, 3],
    ['-x^2', { x: 3 }, -9],
    ['2^-x', { x: 2 }, 0.25],
    ['(x+1)(x-1)', { x: 5 }, 24],
    ['3(x+1)', { x: 2 }, 9],
    ['sqrt(x) + 1', { x: 9 }, 4],
    ['\\frac{1}{2}x + 3', { x: 4 }, 5],
    ['2pi', {}, 2 * Math.PI],
    ['x²+1', { x: 3 }, 10],
    ['1/2x', { x: 4 }, 2], // standard precedence: (1/2)·x
    ['|2x - |x||', { x: -3 }, 9],
    ['−x + 2', { x: 1 }, 1],
  ])('%s', (src, scope, want) => {
    expect(ev(src, scope)).toBeCloseTo(want, 10);
  });

  it('matches mathjs on random polynomials and rationals', () => {
    const rng = mulberry32(7);
    const r = () => Math.round((rng() * 10 - 5) * 2) / 2;
    for (let i = 0; i < 300; i++) {
      const [a, b, c, d] = [r(), r(), r(), r() || 1];
      const src = `${a}*x^3 + ${b}*(x - ${c})^2 - x/${d} + abs(x + ${c})`;
      const x = r();
      expect(ev(src, { x })).toBeCloseTo(Number(mjs(src, { x })), 8);
    }
  });

  it('calls user-defined functions', () => {
    const f = (x: number) => 2 * x + 3;
    const g = (x: number) => x * x;
    expect(ev('f(g(x))', { x: 2 }, ['f', 'g'], { f, g })).toBe(11);
    expect(ev('f(x - 1) + 2', { x: 2 }, ['f'], { f })).toBe(7);
    expect([...calledFns(parseExpr('f(g(x)) + 1', ['f', 'g']))].sort()).toEqual(['f', 'g']);
  });

  it('lists free variables (sliders) and rejects junk', () => {
    expect([...freeVars(parseExpr('a(x-h)^2+k'))].sort()).toEqual(['a', 'h', 'k', 'x']);
    expect(() => parseExpr('2x +')).toThrow();
    expect(() => parseExpr('(x')).toThrow();
    expect(() => parseExpr('x $ 2')).toThrow();
  });
});
