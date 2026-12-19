import { parse, type MathNode } from 'mathjs';
import type { MathQuestion, VerifySpec } from '../../data/types';
import { explicitMultiply, latexToAscii } from './latex';
import { approxEq, choiceInequality, choiceNumbers, evalExpr, FLIP, symbolsOf, type Ineq } from './numeric';
import { nextTerm } from './series';

export interface VerifyResult {
  id: string;
  status: 'pass' | 'fail' | 'unverified';
  messages: string[];
}

type Expected =
  | { type: 'numbers'; values: number[]; ordered: boolean }
  | { type: 'ineq'; ineq: Ineq }
  | { type: 'expr'; expr: string };

function linearCoeffs(h: (v: number) => number): { slope: number; intercept: number } {
  const h0 = h(0);
  const h1 = h(1);
  const slope = h1 - h0;
  if (!approxEq(h(2) - h0, 2 * slope) || !approxEq(h(-3) - h0, -3 * slope)) throw new Error('equation is not linear');
  if (slope === 0) throw new Error('equation has no unique solution');
  return { slope, intercept: h0 };
}

function sides(eq: string, splitter: RegExp): [string, string, string] {
  const m = eq.match(splitter);
  if (!m || m.index === undefined) throw new Error(`cannot split "${eq}"`);
  return [eq.slice(0, m.index), m[0], eq.slice(m.index + m[0].length)];
}

/** The one real root of h on [-1000, 1000], ignoring poles; throws if there are 0 or several. */
function uniqueRoot(h: (x: number) => number): number {
  const safe = (x: number) => {
    try {
      return h(x);
    } catch {
      return NaN;
    }
  };
  const roots: number[] = [];
  const step = 0.37; // irrational-ish step so sample points rarely hit a pole exactly
  let x0 = -1000;
  let y0 = safe(x0);
  for (let x1 = x0 + step; x1 <= 1000; x1 += step) {
    const y1 = safe(x1);
    if (Number.isFinite(y0) && Number.isFinite(y1) && Math.sign(y0) !== Math.sign(y1)) {
      let lo = x0;
      let hi = x1;
      for (let i = 0; i < 100; i++) {
        const mid = (lo + hi) / 2;
        if (Math.sign(safe(mid)) === Math.sign(safe(lo))) lo = mid;
        else hi = mid;
      }
      const root = (lo + hi) / 2;
      if (Math.abs(safe(root)) < 1e-6) roots.push(Math.round(root * 1e6) / 1e6); // a pole flips sign without a zero
    }
    x0 = x1;
    y0 = y1;
  }
  if (roots.length !== 1) throw new Error(`equation has ${roots.length} real solutions in range`);
  return roots[0];
}

export function computeExpected(spec: VerifySpec): Expected {
  switch (spec.kind) {
    case 'evaluate':
      return { type: 'numbers', values: [evalExpr(spec.expr, spec.vars)], ordered: true };
    case 'solveLinear': {
      const v = spec.variable ?? 'x';
      const [l, , r] = sides(spec.equation, /=/);
      const h = (x: number) => evalExpr(`(${l}) - (${r})`, { [v]: x });
      try {
        const { slope, intercept } = linearCoeffs(h);
        return { type: 'numbers', values: [-intercept / slope], ordered: true };
      } catch {
        // e.g. a proportion with the unknown in a denominator: find the single real root numerically
        return { type: 'numbers', values: [uniqueRoot(h)], ordered: true };
      }
    }
    case 'inequality': {
      const v = spec.variable ?? 'x';
      const [l, op, r] = sides(spec.inequality, /<=|>=|<|>/);
      const { slope, intercept } = linearCoeffs((x) => evalExpr(`(${l}) - (${r})`, { [v]: x }));
      const o = op as Ineq['op'];
      return { type: 'ineq', ineq: { op: slope > 0 ? o : FLIP[o], value: -intercept / slope } };
    }
    case 'system': {
      const coeffs = spec.eqs.map((eq) => {
        const [l, , r] = sides(eq, /=/);
        const h = (x: number, y: number) => evalExpr(`(${l}) - (${r})`, { x, y });
        const c0 = h(0, 0);
        return { a: h(1, 0) - c0, b: h(0, 1) - c0, c: -c0 };
      });
      const [e1, e2] = coeffs;
      const det = e1.a * e2.b - e2.a * e1.b;
      if (det === 0) throw new Error('system has no unique solution');
      const x = (e1.c * e2.b - e2.c * e1.b) / det;
      const y = (e1.a * e2.c - e2.a * e1.c) / det;
      if (spec.ask === 'x') return { type: 'numbers', values: [x], ordered: true };
      if (spec.ask === 'y') return { type: 'numbers', values: [y], ordered: true };
      if (spec.ask === 'sum') return { type: 'numbers', values: [x + y], ordered: true };
      return { type: 'numbers', values: [x, y], ordered: true };
    }
    case 'quadraticRoots': {
      const { a, b, c } = spec;
      const d = b * b - 4 * a * c;
      if (d < 0) throw new Error('no real roots');
      const r1 = (-b + Math.sqrt(d)) / (2 * a);
      const r2 = (-b - Math.sqrt(d)) / (2 * a);
      return { type: 'numbers', values: d === 0 ? [r1] : [r1, r2], ordered: false };
    }
    case 'series': {
      const n = nextTerm(spec.terms);
      if (!n) throw new Error('no known pattern fits the series');
      return { type: 'numbers', values: [n.value], ordered: true };
    }
    case 'compose': {
      const inner = spec.order === 'f(g(x))' ? spec.g : spec.f;
      const outer = spec.order === 'f(g(x))' ? spec.f : spec.g;
      const mid = evalExpr(inner, { x: spec.at });
      return { type: 'numbers', values: [evalExpr(outer, { x: mid })], ordered: true };
    }
    case 'inverse': {
      const h = (x: number) => evalExpr(spec.f, { x }) - spec.at;
      let lo = -1e4;
      let hi = 1e4;
      if (Math.sign(h(lo)) === Math.sign(h(hi))) throw new Error('cannot bracket inverse');
      for (let i = 0; i < 200; i++) {
        const mid = (lo + hi) / 2;
        if (Math.sign(h(mid)) === Math.sign(h(lo))) lo = mid;
        else hi = mid;
      }
      const root = (lo + hi) / 2;
      const rounded = Math.round(root * 1e6) / 1e6;
      return { type: 'numbers', values: [rounded], ordered: true };
    }
    case 'equivalent':
      return { type: 'expr', expr: spec.expr };
  }
}

function sameNumbers(expected: number[], got: number[], ordered: boolean): boolean {
  if (ordered) return expected.length === got.length && expected.every((v, i) => approxEq(v, got[i]));
  const uniq = (a: number[]) => a.filter((v, i) => a.findIndex((w) => approxEq(v, w)) === i);
  const e = uniq(expected);
  const g = uniq(got);
  return e.length === g.length && e.every((v) => g.some((w) => approxEq(v, w)));
}

function choiceToExpr(choice: string): string {
  let s = latexToAscii(choice);
  const m = s.match(/^\s*[a-zA-Z](\^\(?-1\)?)?(\([a-z]\))?\s*=(?!=)(.*)$/);
  if (m) s = m[3];
  return explicitMultiply(s.trim());
}

function equivalentExprs(a: string, b: string): boolean {
  const vars = [...new Set([...symbolsOf(a), ...symbolsOf(b)])];
  let checked = 0;
  for (let trial = 0; trial < 40 && checked < 6; trial++) {
    const scope: Record<string, number> = {};
    for (const v of vars) scope[v] = Math.round((Math.random() * 20 - 10) * 100) / 100 || 1.37;
    let va: number;
    let vb: number;
    try {
      va = evalExpr(a, scope);
      vb = evalExpr(b, scope);
    } catch {
      continue;
    }
    if (!approxEq(va, vb)) return false;
    checked++;
  }
  return checked >= 3;
}

function matches(expected: Expected, choice: string): boolean | null {
  if (expected.type === 'numbers') {
    const got = choiceNumbers(choice);
    if (!got) return null;
    return sameNumbers(expected.values, got, expected.ordered);
  }
  if (expected.type === 'ineq') {
    const got = choiceInequality(choice);
    if (!got) return null;
    return got.op === expected.ineq.op && approxEq(got.value, expected.ineq.value);
  }
  try {
    const expr = choiceToExpr(choice);
    parse(expr);
    return equivalentExprs(expected.expr, expr);
  } catch {
    return null;
  }
}

/** True if `answer` (a choice-style string) is the correct answer for `spec`. Used for lesson "Try it" checks. */
export function checkAnswer(spec: VerifySpec, answer: string): boolean {
  return matches(computeExpected(spec), answer) === true;
}

/** Flags arithmetic that a no-calculator test would not ask for. */
export function noCalculatorIssues(q: MathQuestion): string[] {
  const issues: string[] = [];
  const decimals = (q.prompt + ' ' + q.choices.join(' ')).match(/\d*\.\d{3,}/g);
  if (decimals) issues.push(`numbers with 3+ decimal places: ${decimals.join(', ')}`);
  if (q.verify?.kind === 'evaluate') {
    const digits = (n: number) => String(Math.trunc(Math.abs(n))).length;
    try {
      parse(explicitMultiply(q.verify.expr)).traverse((node: MathNode) => {
        const op = node as unknown as { type: string; op?: string; args?: MathNode[] };
        if (op.type === 'OperatorNode' && op.op === '*' && op.args?.length === 2) {
          const vals = op.args.map((a) => (a.type === 'ConstantNode' ? Number((a as unknown as { value: number }).value) : NaN));
          if (vals.every((v) => Number.isFinite(v))) {
            const [da, db] = vals.map(digits).sort((x, y) => y - x);
            if (da > 3 || (da >= 3 && db >= 3)) issues.push(`multiplication ${vals.join(' × ')} is bigger than 3-digit × 2-digit`);
          }
        }
      });
    } catch {
      /* parse problems are reported by verifyMath */
    }
  }
  return issues;
}

export function verifyMath(q: MathQuestion): VerifyResult {
  const messages: string[] = [];
  const trimmed = q.choices.map((c) => latexToAscii(c).replace(/\s+/g, ''));
  if (new Set(trimmed).size !== 4) messages.push('choices are not all distinct');
  messages.push(...noCalculatorIssues(q).map((m) => `no-calculator: ${m}`));

  if (!q.verify) return { id: q.id, status: messages.length ? 'fail' : 'unverified', messages };

  let expected: Expected;
  try {
    expected = computeExpected(q.verify);
  } catch (e) {
    messages.push(`verify spec error: ${(e as Error).message}`);
    return { id: q.id, status: 'fail', messages };
  }
  const results = q.choices.map((c) => matches(expected, c));
  if (results[q.answer] !== true) {
    messages.push(
      `answer ${'ABCD'[q.answer]} ("${q.choices[q.answer]}") does not match computed ${JSON.stringify(expected)}` +
        (results[q.answer] === null ? ' (could not parse choice)' : ''),
    );
  }
  results.forEach((r, i) => {
    if (i !== q.answer && r === true) messages.push(`distractor ${'ABCD'[i]} ("${q.choices[i]}") also equals the answer`);
  });
  return { id: q.id, status: messages.length ? 'fail' : 'pass', messages };
}
