/**
 * A small math-expression compiler for the graphing panel.
 * Accepts what learners type: 2x^2 - 3x + 1, a(x - h)^2 + k, |x - 4|, sqrt(x), 1/2x, f(g(x)), 2^x, pi, e.
 * Implicit multiplication is supported (2x, 3(x+1), (x+1)(x-1), 2pi, xy is treated as x*y).
 */

export type Node =
  | { t: 'num'; v: number }
  | { t: 'var'; name: string }
  | { t: 'neg'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node }
  | { t: 'call'; name: string; args: Node[] };

export const BUILTINS: Record<string, (...a: number[]) => number> = {
  sqrt: Math.sqrt,
  abs: Math.abs,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  ln: Math.log,
  log: Math.log10,
  exp: Math.exp,
  min: Math.min,
  max: Math.max,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
};
export const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E };

type Tok = { k: 'num'; v: number } | { k: 'id'; v: string } | { k: 'op'; v: string };

export class ExprError extends Error {}

function tokenize(src: string, fnNames: Set<string>): Tok[] {
  const s = src
    .replace(/\\left|\\right/g, '')
    .replace(/\\cdot|\\times|·|×/g, '*')
    .replace(/\\div|÷/g, '/')
    .replace(/−|–/g, '-')
    .replace(/\\sqrt/g, 'sqrt')
    .replace(/\\pi|π/g, 'pi')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))')
    .replace(/[{}]/g, (c) => (c === '{' ? '(' : ')'))
    .replace(/²/g, '^2')
    .replace(/³/g, '^3');
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/)!;
      out.push({ k: 'num', v: Number(m[0]) });
      i += m[0].length;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      // longest known multi-letter name (builtins, constants, user functions), otherwise a single letter
      const word = s.slice(i).match(/^[a-zA-Z]+/)![0];
      const names = [...Object.keys(BUILTINS), ...Object.keys(CONSTANTS), ...fnNames].sort((a, b) => b.length - a.length);
      const hit = names.find((n) => word.startsWith(n) && n.length > 1);
      const name = hit ?? c;
      out.push({ k: 'id', v: name });
      i += name.length;
      continue;
    }
    if ('+-*/^()|,'.includes(c)) {
      out.push({ k: 'op', v: c });
      i++;
      continue;
    }
    throw new ExprError(`Unexpected "${c}"`);
  }
  return out;
}

/** Parse an expression into an AST. `fnNames` are user-defined functions (e.g. f, g) that may be called. */
export function parseExpr(src: string, fnNames: Iterable<string> = []): Node {
  const fns = new Set(fnNames);
  const toks = tokenize(src, fns);
  let p = 0;
  let absDepth = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.k === 'op' && peek()!.v === v;
  const expect = (v: string) => {
    if (!isOp(v)) throw new ExprError(`Expected "${v}"`);
    p++;
  };

  function expression(): Node {
    let a = term();
    while (isOp('+') || isOp('-')) {
      const op = toks[p++].v as '+' | '-';
      a = { t: 'bin', op, a, b: term() };
    }
    return a;
  }
  // can the next token start an implicit-multiplication factor?
  function startsFactor(): boolean {
    const t = peek();
    if (!t) return false;
    if (t.k === 'num' || t.k === 'id') return true;
    if (t.k === 'op' && t.v === '(') return true;
    if (t.k === 'op' && t.v === '|') return absDepth === 0; // a "|" inside |...| closes it
    return false;
  }
  function term(): Node {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = toks[p++].v as '*' | '/';
        a = { t: 'bin', op, a, b: unary() };
      } else if (startsFactor()) {
        a = { t: 'bin', op: '*', a, b: power() };
      } else return a;
    }
  }
  function unary(): Node {
    if (isOp('-')) {
      p++;
      return { t: 'neg', a: unary() };
    }
    if (isOp('+')) {
      p++;
      return unary();
    }
    return power();
  }
  function power(): Node {
    const base = atom();
    if (isOp('^')) {
      p++;
      return { t: 'bin', op: '^', a: base, b: unary() }; // right-assoc, allows 2^-x
    }
    return base;
  }
  function atom(): Node {
    const t = peek();
    if (!t) throw new ExprError('Expression ended early');
    if (t.k === 'num') {
      p++;
      return { t: 'num', v: t.v };
    }
    if (t.k === 'id') {
      p++;
      if ((t.v in BUILTINS || fns.has(t.v)) && isOp('(')) {
        p++;
        const args = [expression()];
        while (isOp(',')) {
          p++;
          args.push(expression());
        }
        expect(')');
        return { t: 'call', name: t.v, args };
      }
      if (t.v in BUILTINS && !isOp('(')) {
        // sqrt x  → sqrt(x) for a single following atom
        return { t: 'call', name: t.v, args: [power()] };
      }
      if (t.v in CONSTANTS) return { t: 'num', v: CONSTANTS[t.v] };
      return { t: 'var', name: t.v };
    }
    if (t.v === '(') {
      p++;
      const e = expression();
      expect(')');
      return e;
    }
    if (t.v === '|') {
      p++;
      absDepth++;
      const e = expression();
      absDepth--;
      expect('|');
      return { t: 'call', name: 'abs', args: [e] };
    }
    throw new ExprError(`Unexpected "${t.v}"`);
  }

  const node = expression();
  if (p < toks.length) throw new ExprError(`Unexpected "${toks[p].v}"`);
  return node;
}

/** Free variables used by an expression (excluding constants). */
export function freeVars(n: Node, out = new Set<string>()): Set<string> {
  switch (n.t) {
    case 'var':
      out.add(n.name);
      break;
    case 'neg':
      freeVars(n.a, out);
      break;
    case 'bin':
      freeVars(n.a, out);
      freeVars(n.b, out);
      break;
    case 'call':
      n.args.forEach((a) => freeVars(a, out));
      break;
  }
  return out;
}

/** Names of user functions an expression calls. */
export function calledFns(n: Node, out = new Set<string>()): Set<string> {
  if (n.t === 'call') {
    if (!(n.name in BUILTINS)) out.add(n.name);
    n.args.forEach((a) => calledFns(a, out));
  } else if (n.t === 'neg') calledFns(n.a, out);
  else if (n.t === 'bin') {
    calledFns(n.a, out);
    calledFns(n.b, out);
  }
  return out;
}

export type Scope = Record<string, number>;
export type UserFns = Record<string, (x: number) => number>;

/** Evaluate an AST. Unknown variables evaluate to NaN. */
export function evaluate(n: Node, scope: Scope, fns: UserFns = {}, depth = 0): number {
  if (depth > 50) return NaN; // guards f(x) = f(x)
  switch (n.t) {
    case 'num':
      return n.v;
    case 'var':
      return n.name in scope ? scope[n.name] : NaN;
    case 'neg':
      return -evaluate(n.a, scope, fns, depth);
    case 'bin': {
      const a = evaluate(n.a, scope, fns, depth);
      const b = evaluate(n.b, scope, fns, depth);
      switch (n.op) {
        case '+':
          return a + b;
        case '-':
          return a - b;
        case '*':
          return a * b;
        case '/':
          return a / b;
        case '^':
          return Math.pow(a, b);
      }
    }
    // falls through (unreachable)
    case 'call': {
      const args = n.args.map((a) => evaluate(a, scope, fns, depth + 1));
      const f = BUILTINS[n.name] ?? fns[n.name];
      return f ? f(...(args as [number])) : NaN;
    }
  }
}

/** Pretty-print an AST back to a compact string (used for labels). */
export function show(n: Node): string {
  switch (n.t) {
    case 'num':
      return String(Math.round(n.v * 1e6) / 1e6);
    case 'var':
      return n.name;
    case 'neg':
      return `-${n.a.t === 'bin' ? `(${show(n.a)})` : show(n.a)}`;
    case 'bin':
      return `${show(n.a)}${n.op === '*' ? '·' : ` ${n.op} `}${show(n.b)}`.replace(/ \^ /g, '^');
    case 'call':
      return n.name === 'abs' ? `|${show(n.args[0])}|` : `${n.name}(${n.args.map(show).join(', ')})`;
  }
}
