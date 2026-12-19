import katex from 'katex';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LESSONS as INDEX } from '../src/content/lessons';
import { parseLesson } from '../src/lib/lessons/parse';
import { UNITS } from '../src/content/units';
import { MATH_TOPICS } from '../src/data/types';
import type { Block } from '../src/lib/lessons/parse';
import { checkAnswer } from '../src/lib/verify/mathVerify';
import { tryChoices } from '../src/lib/lessons/tryChoices';

function* walk(blocks: Block[]): Generator<Block> {
  for (const b of blocks) {
    yield b;
    if (b.type === 'example') yield* walk(b.blocks);
    if (b.type === 'try') yield* walk([...b.body, ...b.blocks]);
  }
}

function texts(b: Block): string[] {
  switch (b.type) {
    case 'p':
    case 'tip':
      return [b.text];
    case 'ul':
    case 'ol':
      return b.items;
    case 'table':
      return [...b.head, ...b.rows.flat()];
    case 'example':
      return [b.title];
    case 'try':
      return [b.prompt, b.answer];
    case 'math':
    case 'graph':
      return [];
  }
}

const root = join(import.meta.dirname, '../src/content/lessons');
const LESSONS = readdirSync(root).flatMap((u) => readdirSync(join(root, u)).map((f) => parseLesson(readFileSync(join(root, u, f), 'utf8'))));

describe('course content', () => {
  it('the build-time index matches the lesson files', () => {
    expect(INDEX.map((l) => l.id).sort()).toEqual(LESSONS.map((l) => l.id).sort());
    for (const l of LESSONS) expect(INDEX.find((x) => x.id === l.id)!.sections.map((s) => s.id)).toEqual(l.sections.map((s) => s.id));
  });

  it('has lessons', () => expect(LESSONS.length).toBeGreaterThan(0));

  it('lesson ids are unique, units exist, orders are unique within a unit', () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of LESSONS) expect(UNITS.some((u) => u.id === l.unit), `${l.id} unit ${l.unit}`).toBe(true);
    for (const u of UNITS) {
      const orders = LESSONS.filter((l) => l.unit === u.id).map((l) => l.order);
      expect(new Set(orders).size, u.id).toBe(orders.length);
    }
  });

  it('every lesson has at least 2 sections and a valid practice link', () => {
    for (const l of LESSONS) {
      expect(l.sections.length, l.id).toBeGreaterThanOrEqual(2);
      if (l.practice) expect([...MATH_TOPICS, 'reading'], l.id).toContain(l.practice);
    }
  });

  it('all math renders in KaTeX without errors', () => {
    const errors: string[] = [];
    for (const l of LESSONS) {
      for (const s of [{ title: l.title, blocks: l.intro }, ...l.sections]) {
        for (const tex of s.title.split('$').filter((_, i) => i % 2 === 1)) {
          try {
            katex.renderToString(tex, { throwOnError: true });
          } catch (e) {
            errors.push(`${l.id} heading: ${(e as Error).message.slice(0, 120)}`);
          }
        }
        for (const b of walk(s.blocks)) {
          const pieces = b.type === 'math' ? [b.tex] : texts(b).flatMap((t) => t.replace(/\\\$/g, '').split('$').filter((_, i) => i % 2 === 1));
          for (const tex of pieces) {
            try {
              katex.renderToString(tex, { throwOnError: true, displayMode: b.type === 'math' });
            } catch (e) {
              errors.push(`${l.id} › ${s.title}: ${(e as Error).message.slice(0, 120)}`);
            }
          }
          for (const t of texts(b)) if ((t.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2) errors.push(`${l.id} › ${s.title}: unbalanced $ in "${t.slice(0, 60)}"`);
        }
      }
    }
    expect(errors).toEqual([]);
  });

  it('every "Try it" answer with a verify spec is correct', () => {
    const wrong: string[] = [];
    for (const l of LESSONS)
      for (const s of l.sections)
        for (const b of walk(s.blocks))
          if (b.type === 'try' && b.verify) {
            let ok = false;
            try {
              ok = checkAnswer(b.verify, b.answer);
            } catch (e) {
              wrong.push(`${l.id}: "${b.prompt}" spec error ${(e as Error).message}`);
              continue;
            }
            if (!ok) wrong.push(`${l.id}: "${b.prompt}" answer ${b.answer} does not match ${JSON.stringify(b.verify)}`);
          }
    expect(wrong).toEqual([]);
  });

  it('every multiple-choice Try-it has a key that resolves to exactly one of its choices', () => {
    const bad: string[] = [];
    for (const l of LESSONS)
      for (const s of l.sections)
        for (const b of walk(s.blocks))
          if (b.type === 'try') {
            const lettered = b.body.some((x) => x.type === 'ul' && x.items.some((it) => /^\*\*[A-D][.)]\*\*/.test(it)));
            if (lettered && !tryChoices(b)) bad.push(`${l.id}: "${b.prompt.slice(0, 60)}" answer "${b.answer.slice(0, 40)}"`);
          }
    expect(bad).toEqual([]);
  });

  it('every lesson graph compiles without errors and has a valid window', async () => {
    const { compile } = await import('../src/lib/graph/model');
    const { parseWindow } = await import('../src/lib/graph/view');
    const bad: string[] = [];
    for (const l of LESSONS)
      for (const s of l.sections)
        for (const b of walk(s.blocks))
          if (b.type === 'graph') {
            if (!b.lines.length) bad.push(`${l.id}: empty graph`);
            for (const it of compile(b.lines).items) if (it.kind === 'error') bad.push(`${l.id}: "${it.src}" — ${it.message}`);
            if (b.window && !parseWindow(b.window)) bad.push(`${l.id}: bad ${b.window}`);
          }
    expect(bad).toEqual([]);
  });
});
