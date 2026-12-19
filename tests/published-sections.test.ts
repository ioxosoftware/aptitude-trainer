import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseLesson, sectionKey } from '../src/lib/lessons/parse';
import published from './fixtures/published-sections.json';

/**
 * Read marks are stored per "lessonId#sectionId". Renaming a published `##` heading (or deleting the section)
 * silently loses the learner's mark. New sections are fine; add them to the fixture once released.
 */
describe('published lesson sections', () => {
  const root = join(import.meta.dirname, '../src/content/lessons');
  const current = new Set(
    readdirSync(root).flatMap((u) =>
      readdirSync(join(root, u)).flatMap((f) => {
        const l = parseLesson(readFileSync(join(root, u, f), 'utf8'));
        return l.sections.map((s) => sectionKey(l.id, s.id));
      }),
    ),
  );
  it('no published section id has been renamed or removed', () => {
    expect((published as string[]).filter((k) => !current.has(k))).toEqual([]);
  });
});
