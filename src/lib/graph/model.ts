/**
 * Graph model: a list of Desmos-style lines compiled together.
 *   y = 2x + 1            curve            f(x) = x^2           named function (plotted)
 *   2x + 1                curve (y = …)    x = 3                vertical line
 *   y < 2x + 1            shaded region    (3, 7)               point
 *   x >= 0                shaded vertical half-plane
 *   a = 2; range=-5..5; step=0.5          slider
 *   y = 2x + 1 {x < 3}    restricted to part of the x-axis (piecewise functions, segments)
 * Options after ";" : hidden, label=Text, dashed.  Unknown letters become sliders automatically.
 */
import { evaluate, ExprError, freeVars, parseExpr, type Node, type UserFns } from './expr';

export interface Opts {
  /** Desmos-style domain restriction, e.g. {x < 3} or {-5 <= x <= 2}: the curve is drawn only where it holds */
  restrict?: (x: number) => boolean;
  hidden?: boolean;
  label?: string;
  dashed?: boolean;
  range?: [number, number];
  step?: number;
}

export type Item =
  | { kind: 'curve'; id: number; src: string; node: Node; name?: string; opts: Opts }
  | { kind: 'vline'; id: number; src: string; node: Node; opts: Opts }
  | { kind: 'ineq'; id: number; src: string; node: Node; op: '<' | '<=' | '>' | '>='; opts: Opts }
  | { kind: 'xineq'; id: number; src: string; node: Node; op: '<' | '<=' | '>' | '>='; opts: Opts }
  | { kind: 'point'; id: number; src: string; x: Node; y: Node; opts: Opts }
  | { kind: 'slider'; id: number; src: string; name: string; value: number; opts: Opts }
  | { kind: 'empty'; id: number; src: string; opts: Opts }
  | { kind: 'error'; id: number; src: string; message: string; opts: Opts };

export interface Model {
  items: Item[];
  /** slider values by name (authored + automatic) */
  sliders: Record<string, { value: number; min: number; max: number; step: number; auto: boolean }>;
  fns: UserFns;
}

const RESERVED = new Set(['x', 'y']);

function parseOpts(parts: string[]): Opts {
  const o: Opts = {};
  for (const raw of parts) {
    const p = raw.trim();
    if (!p) continue;
    if (p === 'hidden') o.hidden = true;
    else if (p === 'dashed') o.dashed = true;
    else if (p.startsWith('label=')) o.label = p.slice(6).trim();
    else if (p.startsWith('range=')) {
      const m = p.slice(6).match(/^\s*(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)\s*$/);
      if (m) o.range = [Number(m[1]), Number(m[2])];
    } else if (p.startsWith('step=')) o.step = Number(p.slice(5));
  }
  return o;
}

/** Split "lhs op rhs" at the top-level relation (=, <, <=, >, >=). */
function splitRelation(s: string): { lhs: string; op: string; rhs: string } | null {
  const m = s.match(/^(.*?)(<=|>=|≤|≥|<|>|=)(.*)$/);
  if (!m) return null;
  const op = m[2] === '≤' ? '<=' : m[2] === '≥' ? '>=' : m[2];
  return { lhs: m[1].trim(), op, rhs: m[3].trim() };
}

/** Parse "{x < 3}", "{x >= -2}", "{-5 <= x <= 2}" into a predicate; null if it isn't an x-restriction. */
export function parseRestriction(inner: string): ((x: number) => boolean) | null {
  const t = inner.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/\s+/g, '');
  const num = (v: string) => {
    try {
      const n = evaluate(parseExpr(v), {});
      return Number.isFinite(n) ? n : null;
    } catch {
      return null;
    }
  };
  const cmp = (a: number, op: string, b: number) => (op === '<' ? a < b : op === '<=' ? a <= b : op === '>' ? a > b : a >= b);
  let m = t.match(/^x(<=|>=|<|>)(.+)$/);
  if (m) {
    const c = num(m[2]);
    return c === null ? null : (x) => cmp(x, m![1], c);
  }
  m = t.match(/^(.+?)(<=|<|>=|>)x(<=|<|>=|>)(.+)$/);
  if (m) {
    const a = num(m[1]);
    const b = num(m[4]);
    if (a === null || b === null) return null;
    return (x) => cmp(a, m![2], x) && cmp(x, m![3], b);
  }
  return null;
}

export function parseLine(src: string, id: number, fnNames: Set<string>): Item {
  const [body, ...rest] = src.split(';');
  const opts = parseOpts(rest);
  let s = body.trim();
  // trailing {…} restrictions (several may be chained); a {…} that isn't an x-restriction stays part of the math
  for (;;) {
    const m = s.match(/\{([^{}]*)\}\s*$/);
    if (!m || !/[<>≤≥]/.test(m[1])) break;
    const r = parseRestriction(m[1]);
    if (!r) return { kind: 'error', id, src, message: `Can't read the restriction {${m[1]}} — try {x < 3} or {-2 <= x <= 5}`, opts };
    const prev = opts.restrict;
    opts.restrict = prev ? (x) => prev(x) && r(x) : r;
    s = s.slice(0, m.index).trim();
  }
  if (!s) return { kind: 'empty', id, src, opts };
  try {
    const pt = s.match(/^\(\s*([^,]+)\s*,\s*([^,]+)\s*\)$/);
    if (pt) return { kind: 'point', id, src, x: parseExpr(pt[1], fnNames), y: parseExpr(pt[2], fnNames), opts };
    const rel = splitRelation(s);
    if (!rel) return { kind: 'curve', id, src, node: parseExpr(s, fnNames), opts };
    const { lhs, op, rhs } = rel;
    if (op === '=') {
      const def = lhs.match(/^([a-zA-Z])\s*\(\s*x\s*\)$/);
      if (def) return { kind: 'curve', id, src, node: parseExpr(rhs, fnNames), name: def[1], opts };
      if (lhs === 'y') return { kind: 'curve', id, src, node: parseExpr(rhs, fnNames), opts };
      if (lhs === 'x') {
        const node = parseExpr(rhs, fnNames);
        if (freeVars(node).has('x')) throw new ExprError('x = … cannot use x on the right');
        return { kind: 'vline', id, src, node, opts };
      }
      if (/^[a-zA-Z]$/.test(lhs) && !RESERVED.has(lhs)) {
        const v = Number(rhs);
        if (!Number.isFinite(v)) throw new ExprError('A slider needs a number, e.g. a = 2');
        return { kind: 'slider', id, src, name: lhs, value: v, opts };
      }
      throw new ExprError('Write y = …, f(x) = …, x = …, a = 2 or a point (a, b)');
    }
    if (lhs === 'x') {
      const node = parseExpr(rhs, fnNames);
      if (freeVars(node).has('x')) throw new ExprError('x < … cannot use x on the right');
      return { kind: 'xineq', id, src, node, op: op as '<' | '<=' | '>' | '>=', opts };
    }
    if (lhs !== 'y') throw new ExprError('Inequalities must start with y or x, e.g. y < 2x + 1 or x >= 0');
    return { kind: 'ineq', id, src, node: parseExpr(rhs, fnNames), op: op as '<' | '<=' | '>' | '>=', opts };
  } catch (e) {
    return { kind: 'error', id, src, message: e instanceof Error ? e.message : String(e), opts };
  }
}

/** Compile all lines together; `overrides` holds slider values the learner has moved. */
export function compile(lines: string[], overrides: Record<string, number> = {}): Model {
  // function names are defined anywhere in the list (Desmos allows use before definition)
  const fnNames = new Set<string>();
  for (const l of lines) {
    const m = l.split(';')[0].match(/^\s*([a-zA-Z])\s*\(\s*x\s*\)\s*=/);
    if (m) fnNames.add(m[1]);
  }
  const items = lines.map((l, i) => parseLine(l, i, fnNames));

  const sliders: Model['sliders'] = {};
  for (const it of items)
    if (it.kind === 'slider') {
      const [min, max] = it.opts.range ?? [-10, 10];
      sliders[it.name] = { value: overrides[it.name] ?? it.value, min, max, step: it.opts.step ?? 0.1, auto: false };
    }
  // automatic sliders for unknown letters
  const used = new Set<string>();
  for (const it of items) {
    const nodes = it.kind === 'point' ? [it.x, it.y] : 'node' in it ? [it.node] : [];
    for (const n of nodes) freeVars(n).forEach((v) => used.add(v));
  }
  for (const v of used)
    if (!RESERVED.has(v) && !(v in sliders) && !fnNames.has(v))
      sliders[v] = { value: overrides[v] ?? 1, min: -10, max: 10, step: 0.1, auto: true };

  const scope: Record<string, number> = Object.fromEntries(Object.entries(sliders).map(([k, s]) => [k, s.value]));
  const fns: UserFns = {};
  for (const it of items)
    if (it.kind === 'curve' && it.name) {
      const node = it.node;
      fns[it.name] = (x: number) => evaluate(node, { ...scope, x }, fns, 0);
    }
  return { items, sliders, fns };
}

/** y-value function for a curve or inequality boundary. */
export function curveFn(model: Model, it: Item): ((x: number) => number) | null {
  if (it.kind !== 'curve' && it.kind !== 'ineq') return null;
  const scope = Object.fromEntries(Object.entries(model.sliders).map(([k, s]) => [k, s.value]));
  const node = it.node;
  const r = it.opts.restrict;
  return (x: number) => (r && !r(x) ? NaN : evaluate(node, { ...scope, x }, model.fns));
}

export function scopeOf(model: Model): Record<string, number> {
  return Object.fromEntries(Object.entries(model.sliders).map(([k, s]) => [k, s.value]));
}
