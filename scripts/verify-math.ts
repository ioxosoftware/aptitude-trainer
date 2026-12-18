/**
 * Verifies every math question's answer key independently, plus reading evidence checks.
 * Usage: npm run verify            (exit code 1 on any failure)
 *        npm run verify -- --file src/data/math/linear.json   (one file, for authoring)
 */
import { readFileSync } from 'node:fs';
import { mathFileSchema } from '../src/data/schema';
import type { MathQuestion } from '../src/data/types';
import { verifyMath } from '../src/lib/verify/mathVerify';
import { answerBalance, verifyPassage } from '../src/lib/verify/readingVerify';
import { loadMath, loadPassages } from './loadBank';

import { passageSchema } from '../src/data/schema';
import type { Passage } from '../src/data/types';

const fileArg = process.argv.indexOf('--file');
const readingArg = process.argv.indexOf('--reading');
if (readingArg > 0) {
  // npm run verify -- --reading src/data/reading/p02.json src/data/reading/p03.json
  let bad = 0;
  const all: Passage[] = [];
  for (const f of process.argv.slice(readingArg + 1)) {
    const parsed = passageSchema.safeParse(JSON.parse(readFileSync(f, 'utf8')));
    if (!parsed.success) {
      bad++;
      console.log(`FAIL ${f}: schema`, JSON.stringify(parsed.error.issues.slice(0, 5)));
      continue;
    }
    all.push(parsed.data as Passage);
    for (const i of verifyPassage(parsed.data as Passage)) {
      bad++;
      console.log(`FAIL ${i.id}: ${i.message}`);
    }
  }
  const b = answerBalance(all.flatMap((p) => p.questions.map((q) => q.answer)));
  console.log(`${all.length} passages, ${all.reduce((s, p) => s + p.questions.length, 0)} questions, ${bad} failures. Answer positions A–D: ${b.shares.map((x) => (x * 100).toFixed(0) + '%').join(' / ')}`);
  process.exit(bad ? 1 : 0);
}
let failures = 0;

let math: MathQuestion[];
if (fileArg > 0) {
  const parsed = mathFileSchema.safeParse(JSON.parse(readFileSync(process.argv[fileArg + 1], 'utf8')));
  if (!parsed.success) {
    console.error(parsed.error.issues.slice(0, 20));
    process.exit(1);
  }
  math = parsed.data as MathQuestion[];
} else {
  math = loadMath();
}

const ids = new Set<string>();
const unverified: string[] = [];
for (const q of math) {
  if (ids.has(q.id)) {
    console.log(`FAIL ${q.id}: duplicate id`);
    failures++;
  }
  ids.add(q.id);
  const r = verifyMath(q);
  if (r.status === 'fail') {
    failures++;
    console.log(`FAIL ${q.id}: ${r.messages.join('; ')}`);
  } else if (r.status === 'unverified') unverified.push(q.id);
}
const verified = math.length - unverified.length;
console.log(`\nMath: ${math.length} questions, ${verified - failures} verified ok, ${failures} failed, ${unverified.length} without a verify spec (${((verified / Math.max(1, math.length)) * 100).toFixed(1)}% have specs)`);
if (unverified.length) console.log(`Spot-check by hand: ${unverified.join(', ')}`);
const mb = answerBalance(math.map((q) => q.answer));
console.log(`Math answer positions A–D: ${mb.shares.map((s) => (s * 100).toFixed(0) + '%').join(' / ')}`);

if (fileArg < 0) {
  const passages = loadPassages();
  let rFail = 0;
  for (const p of passages)
    for (const i of verifyPassage(p)) {
      rFail++;
      console.log(`FAIL ${i.id}: ${i.message}`);
    }
  const all = passages.flatMap((p) => p.questions);
  const rb = answerBalance(all.map((q) => q.answer));
  console.log(`\nReading: ${passages.length} passages, ${all.length} questions, ${rFail} issues`);
  console.log(`Reading answer positions A–D: ${rb.shares.map((s) => (s * 100).toFixed(0) + '%').join(' / ')}${rb.over.length ? '  OVER 35%: ' + rb.over.join(',') : ''}`);
  failures += rFail + (all.length >= 20 ? rb.over.length : 0);
}
process.exit(failures ? 1 : 0);
