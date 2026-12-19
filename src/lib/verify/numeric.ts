import { evaluate, parse, type MathNode } from 'mathjs';
import { explicitMultiply, latexToAscii } from './latex';

export const EPS = 1e-7;
export const approxEq = (a: number, b: number) => Math.abs(a - b) <= EPS * Math.max(1, Math.abs(a), Math.abs(b));

export function evalExpr(expr: string, scope: Record<string, number> = {}): number {
  const v = evaluate(explicitMultiply(expr), { ...scope });
  const n = typeof v === 'number' ? v : Number(v);
  if (!Number.isFinite(n)) throw new Error(`non-finite result for ${expr}`);
  return n;
}

/** Variables (free symbols) referenced in an expression. */
export function symbolsOf(expr: string): string[] {
  const names = new Set<string>();
  const fns = new Set(['sqrt', 'nthRoot', 'abs', 'pi', 'e']);
  parse(explicitMultiply(expr)).traverse((node: MathNode) => {
    if (node.type === 'SymbolNode') {
      const name = (node as unknown as { name: string }).name;
      if (!fns.has(name)) names.add(name);
    }
  });
  return [...names];
}

function stripAssignment(piece: string): string {
  // "x = 5", "f(x) = 2x+1", "f^-1(x) = ...", "y=3"
  const m = piece.match(/^\s*[a-zA-Z](\^\(?-1\)?)?(\*?\([a-z]\))?\s*=(?!=)(.*)$/);
  return m ? m[3] : piece;
}

/**
 * Extract the numeric value(s) a choice string states. "$-4$" -> [-4];
 * "$x = 2$ or $x = -3$" -> [2,-3]; "$(3, -1)$" -> [3,-1]; "$2 \pm \sqrt{3}$" -> [2+√3, 2-√3].
 * Returns null if any piece cannot be evaluated to a number.
 */
export function choiceNumbers(choice: string): number[] | null {
  let s = latexToAscii(choice);
  const pair = s.match(/^\(\s*([^,]+),\s*([^,]+)\)$/);
  if (pair) s = `${pair[1]} , ${pair[2]}`;
  // split on separators that are not inside parentheses (so nthRoot(27, 3) stays whole)
  const pieces: string[] = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(') depth++;
    if (c === ')') depth--;
    const word = depth === 0 ? s.slice(i).match(/^\s+(and|or)\s+/) : null;
    if (depth === 0 && (c === ',' || c === ';')) {
      pieces.push(cur);
      cur = '';
    } else if (word) {
      pieces.push(cur);
      cur = '';
      i += word[0].length - 1;
    } else cur += c;
  }
  pieces.push(cur);
  const kept = pieces.map((p) => p.trim()).filter((p) => p.length > 0);
  const out: number[] = [];
  for (const raw of kept) {
    const piece = stripAssignment(raw).trim();
    if (piece.includes('±')) {
      const [a, b] = piece.split('±');
      try {
        const base = a.trim() === '' ? 0 : evalExpr(a);
        const off = evalExpr(b);
        out.push(base + off, base - off);
      } catch {
        return null;
      }
      continue;
    }
    try {
      out.push(evalExpr(piece));
    } catch {
      return null;
    }
  }
  return out.length ? out : null;
}

export type Ineq = { op: '<' | '>' | '<=' | '>='; value: number };
const FLIP: Record<Ineq['op'], Ineq['op']> = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };

export function choiceInequality(choice: string, variable = 'x'): Ineq | null {
  const s = latexToAscii(choice);
  const m = s.match(/^(.*?)(<=|>=|<|>)(.*)$/);
  if (!m) return null;
  const [, left, op, right] = m;
  try {
    if (left.trim() === variable) return { op: op as Ineq['op'], value: evalExpr(right) };
    if (right.trim() === variable) return { op: FLIP[op as Ineq['op']], value: evalExpr(left) };
  } catch {
    return null;
  }
  return null;
}

export { FLIP };
