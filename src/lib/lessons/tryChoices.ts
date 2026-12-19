import type { Block } from './parse';

type Try = Extract<Block, { type: 'try' }>;

export interface TryChoices {
  choices: string[]; // display text without the "**A.**" label
  correct: number; // index into choices
  /** body blocks other than the choice list (e.g. a short passage) */
  rest: Block[];
}

const LABEL = /^\*\*([A-D])[.)]\*\*\s*/;
const norm = (s: string) =>
  s
    .replace(/\\?\$/g, '') // math delimiters and escaped dollar signs
    .replace(/\\?%/g, '')
    .replace(/\{,\}/g, '')
    .replace(/\\[,;!]/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
/** Same value? Plain numbers compare numerically (\$30 = 30.00); anything else compares as normalized text. */
const same = (a: string, b: string) => {
  const x = norm(a).replace(/,(?=\d{3}\b)/g, '');
  const y = norm(b).replace(/,(?=\d{3}\b)/g, '');
  const num = /^-?\d+(\.\d+)?$/;
  return num.test(x) && num.test(y) ? Number(x) === Number(y) : x === y;
};

/**
 * A Try-it is multiple choice when its body has a list of exactly four items labelled **A.** … **D.**.
 * The key is the letter at the start of `answer:` ("C — because…"), or else the choice whose text equals the answer.
 * Returns null when the Try-it isn't multiple choice or the key can't be resolved to exactly one choice.
 */
export function tryChoices(t: Try): TryChoices | null {
  const i = t.body.findIndex((b) => b.type === 'ul' && b.items.length === 4 && b.items.every((it, k) => LABEL.exec(it)?.[1] === 'ABCD'[k]));
  if (i < 0) return null;
  const list = t.body[i] as { items: string[] };
  const choices = list.items.map((it) => it.replace(LABEL, ''));
  const letter = t.answer.match(/^\s*\(?([A-D])\)?(?:\s|[.)—–-]|$)/);
  let correct = letter ? 'ABCD'.indexOf(letter[1]) : -1;
  if (correct < 0) {
    const matches = choices.flatMap((c, k) => (same(c, t.answer) ? [k] : []));
    if (matches.length !== 1) return null;
    correct = matches[0];
  }
  return { choices, correct, rest: t.body.filter((_, k) => k !== i) };
}
