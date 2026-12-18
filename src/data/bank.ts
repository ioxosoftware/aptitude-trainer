import type { MathQuestion, Passage, Question, ReadingQuestion } from './types';

const mathFiles = import.meta.glob<MathQuestion[]>('./math/*.json', { eager: true, import: 'default' });
const passageFiles = import.meta.glob<Passage>('./reading/*.json', { eager: true, import: 'default' });

export const MATH: MathQuestion[] = Object.keys(mathFiles)
  .sort()
  .flatMap((k) => mathFiles[k]);
export const PASSAGES: Passage[] = Object.keys(passageFiles)
  .sort()
  .map((k) => passageFiles[k]);
export const READING: ReadingQuestion[] = PASSAGES.flatMap((p) => p.questions);

const byId = new Map<string, Question>();
for (const q of MATH) byId.set(q.id, q);
for (const q of READING) byId.set(q.id, q);
const passageOf = new Map<string, Passage>();
for (const p of PASSAGES) for (const q of p.questions) passageOf.set(q.id, p);

export const getQuestion = (id: string): Question | undefined => byId.get(id);
export const getPassageFor = (questionId: string): Passage | undefined => passageOf.get(questionId);
export const getPassage = (id: string): Passage | undefined => PASSAGES.find((p) => p.id === id);
