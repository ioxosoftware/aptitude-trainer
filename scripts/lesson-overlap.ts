/** Report lesson examples/Try-its that reuse practice-bank questions. Usage: npx tsx scripts/lesson-overlap.ts */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseLesson } from '../src/lib/lessons/parse';
import { findOverlaps } from '../src/lib/lessons/overlap';
import { loadMath } from './loadBank';

const root = join(import.meta.dirname, '../src/content/lessons');
const lessons = readdirSync(root).flatMap((u) => readdirSync(join(root, u)).map((f) => parseLesson(readFileSync(join(root, u, f), 'utf8'))));
const bank = loadMath();
const hits = findOverlaps(lessons, bank);
const byQ = new Map(bank.map((q) => [q.id, q]));
for (const h of hits) console.log(`${h.lessonId} [${h.kind}] ↔ ${h.questionId} (d${byQ.get(h.questionId)!.difficulty}): ${h.reason} — "${h.text}"`);
console.log(`\n${hits.length} overlaps (${hits.filter((h) => h.kind === 'try').length} in Try-its, ${hits.filter((h) => byQ.get(h.questionId)!.difficulty === 3).length} with difficulty-3 questions)`);
