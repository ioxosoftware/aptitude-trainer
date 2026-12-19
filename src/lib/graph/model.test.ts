import { compile, curveFn } from './model';
import { coincident, keyPoints, nice, zeros, turning } from './analysis';

describe('graph model', () => {
  it('classifies lines', () => {
    const m = compile(['y = 2x + 1', 'f(x) = x^2', 'g(x) = f(x - 3) + 1', 'x = 3', 'y < -x + 4', '(2, 5); label=P', 'a = 2; range=-5..5; step=0.5', 'a x + b', 'oops = = ']);
    expect(m.items.map((i) => i.kind)).toEqual(['curve', 'curve', 'curve', 'vline', 'ineq', 'point', 'slider', 'curve', 'error']);
    expect(m.sliders.a).toMatchObject({ value: 2, min: -5, max: 5, step: 0.5, auto: false });
    expect(m.sliders.b).toMatchObject({ value: 1, auto: true });
    expect(curveFn(m, m.items[2])!(5)).toBe(5); // f(2) + 1
  });

  it('parses vertical inequalities', () => {
    const m = compile(['x >= 0', 'x < a', 'x < x + 1']);
    expect(m.items.map((i) => i.kind)).toEqual(['xineq', 'xineq', 'error']);
  });
  it('restricts a curve to part of the x-axis, Desmos-style', () => {
    const m = compile(['y = 2x + 1 {x < 3}', 'y = x^2 - 4 {x >= 3}', 'y = 3 {-2 <= x <= 1}', 'y = \\frac{1}{2}x', 'y = x {x < }']);
    const [a, b, c, d] = m.items.map((it) => curveFn(m, it));
    expect(a!(2)).toBe(5);
    expect(a!(3)).toBeNaN();
    expect(b!(3)).toBe(5);
    expect(c!(-2)).toBe(3);
    expect(c!(1.5)).toBeNaN();
    expect(d!(4)).toBe(2); // a LaTeX brace at the end is not a restriction
    expect(m.items[4]).toMatchObject({ kind: 'error' });
  });
  it('applies slider overrides', () => {
    const m = compile(['y = a x^2', 'a = 1'], { a: 3 });
    expect(curveFn(m, m.items[0])!(2)).toBe(12);
  });

  it('treats an undefined name before parentheses as multiplication, like Desmos', () => {
    const m = compile(['y = h(x + 1)']);
    expect(m.sliders.h).toMatchObject({ auto: true });
    expect(curveFn(m, m.items[0])!(2)).toBe(3);
  });
});

describe('graph analysis', () => {
  it('finds roots, vertex and intercept of a parabola', () => {
    const f = (x: number) => x * x - 2 * x - 3; // roots -1, 3; vertex (1, -4)
    expect(zeros(f, -10, 10).map(nice)).toEqual(['-1', '3']);
    expect(turning(f, -10, 10).map((t) => [nice(t.x), nice(t.y), t.kind])).toEqual([['1', '-4', 'min']]);
  });
  it('finds a double root and ignores poles', () => {
    expect(zeros((x) => (x - 2) ** 2, -10, 10).map(nice)).toEqual(['2']);
    expect(zeros((x) => 1 / (x - 1), -10, 10)).toEqual([]);
  });
  it('finds intersections of two lines (a system)', () => {
    const pts = keyPoints([(x) => 2 * x + 1, (x) => -x + 7], -10, 10).filter((p) => p.kind === 'intersection');
    expect(pts.map((p) => [nice(p.x), nice(p.y)])).toEqual([['2', '5']]);
  });
  it('treats identical curves as coincident, not as hundreds of intersections', () => {
    const f = (x: number) => 4 * (x + 3);
    const g = (x: number) => 4 * x + 12;
    expect(keyPoints([f, g], -10, 10).filter((p) => p.kind === 'intersection')).toEqual([]);
    expect(coincident([f, g, (x: number) => x], -10, 10)).toEqual([[0, 1]]);
    expect(zeros(() => 0, -10, 10)).toEqual([]);
  });
});
