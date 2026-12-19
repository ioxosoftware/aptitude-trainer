import type { MathQuestion } from '../../data/types';
import type { Block, Lesson } from './parse';

/** A fingerprint of a problem: its math segments with spacing removed, plus the multiset of numbers it uses. */
export function fingerprint(text: string): { math: string[]; numbers: string } {
  const math = [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1].replace(/\s+/g, '').replace(/\\[,;!]/g, '')).filter((m) => m.length >= 6);
  const numbers = (text.match(/\d+(?:\.\d+)?/g) ?? []).sort().join(',');
  return { math, numbers };
}

export interface Overlap {
  lessonId: string;
  questionId: string;
  kind: 'example' | 'try';
  text: string;
  reason: string;
}

function* problems(blocks: Block[]): Generator<{ kind: 'example' | 'try'; text: string }> {
  for (const b of blocks) {
    if (b.type === 'example') {
      yield { kind: 'example', text: b.title };
      yield* problems(b.blocks);
    } else if (b.type === 'try') yield { kind: 'try', text: b.prompt };
  }
}

/**
 * Lesson problems that reuse a bank question: same non-trivial math expression, or the same 3+ numbers
 * in the same order of magnitude (word problems with identical figures).
 */
export function findOverlaps(lessons: Lesson[], bank: MathQuestion[]): Overlap[] {
  const bankPrints = bank.map((q) => ({ q, f: fingerprint(q.prompt) }));
  const out: Overlap[] = [];
  for (const l of lessons)
    for (const s of l.sections)
      for (const p of problems(s.blocks)) {
        const f = fingerprint(p.text);
        for (const { q, f: g } of bankPrints) {
          const sharedMath = f.math.find((m) => g.math.includes(m));
          const nums = f.numbers.split(',').filter(Boolean);
          // identical figures in a word problem: 4+ numbers including at least one that isn't a tiny constant
          const sameNumbers = nums.length >= 4 && nums.some((n) => Number(n) >= 10) && f.numbers === g.numbers;
          // a duplicate = the same problem: shares an expression AND uses exactly the same numbers,
          // or is a word problem (little math) with identical figures
          const sameAll = !!sharedMath && f.numbers === g.numbers;
          if (sameAll || (sameNumbers && f.math.length === 0))
            out.push({ lessonId: l.id, questionId: q.id, kind: p.kind, text: p.text.slice(0, 90), reason: sharedMath ? `same expression ${sharedMath}` : `same numbers ${f.numbers}` });
        }
      }
  return out;
}
