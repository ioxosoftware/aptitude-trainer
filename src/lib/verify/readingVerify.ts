import type { Passage } from '../../data/types';

export interface ReadingIssue {
  id: string;
  message: string;
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function verifyPassage(p: Passage): ReadingIssue[] {
  const issues: ReadingIssue[] = [];
  const words = countWords(p.text);
  if (words < 250 || words > 450) issues.push({ id: p.id, message: `passage is ${words} words (want 250–450)` });
  if (Math.abs(words - p.wordCount) > 5) issues.push({ id: p.id, message: `wordCount ${p.wordCount} but text has ${words}` });
  const ids = new Set<string>();
  for (const q of p.questions) {
    if (ids.has(q.id)) issues.push({ id: q.id, message: 'duplicate question id' });
    ids.add(q.id);
    if (!p.text.includes(q.evidence)) issues.push({ id: q.id, message: `evidence is not an exact substring of ${p.id}` });
    const norm = q.choices.map((c) => c.trim().toLowerCase());
    if (new Set(norm).size !== 4) issues.push({ id: q.id, message: 'choices are not all distinct' });
  }
  return issues;
}

/** Share of answers at each position A–D; flags any letter above `max`. */
export function answerBalance(answers: number[], max = 0.35): { shares: number[]; over: string[] } {
  const counts = [0, 0, 0, 0];
  for (const a of answers) counts[a]++;
  const shares = counts.map((c) => (answers.length ? c / answers.length : 0));
  const over = shares.flatMap((s, i) => (s > max ? ['ABCD'[i]] : []));
  return { shares, over };
}
