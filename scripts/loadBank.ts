import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { mathFileSchema, passageSchema } from '../src/data/schema';
import type { MathQuestion, Passage } from '../src/data/types';

const root = join(import.meta.dirname, '..', 'src', 'data');

export function loadMath(): MathQuestion[] {
  const dir = join(root, 'math');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .flatMap((f) => mathFileSchema.parse(JSON.parse(readFileSync(join(dir, f), 'utf8'))) as MathQuestion[]);
}

export function loadPassages(): Passage[] {
  const dir = join(root, 'reading');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => passageSchema.parse(JSON.parse(readFileSync(join(dir, f), 'utf8'))) as Passage);
}
