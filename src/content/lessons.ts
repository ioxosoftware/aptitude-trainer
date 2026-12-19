import index from 'virtual:lesson-index';
import { parseLesson, sectionKey, type Lesson, type LessonMeta } from '../lib/lessons/parse';
import { UNITS } from './units';

/** Lesson metadata plus section ids/titles (no bodies) — built at compile time. */
export interface LessonSummary extends LessonMeta {
  path: string;
  sections: { id: string; title: string }[];
}

const bodies = import.meta.glob<string>('./lessons/**/*.md', { query: '?raw', import: 'default' });

const unitOrder = new Map(UNITS.map((u, i) => [u.id, i]));

/** All lessons in course order (unit order, then lesson order). */
export const LESSONS: LessonSummary[] = [...index].sort(
  (a, b) => (unitOrder.get(a.unit)! - unitOrder.get(b.unit)!) || a.order - b.order,
);

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonsInUnit = (unit: string) => LESSONS.filter((l) => l.unit === unit);
export const allSectionKeys = (l: LessonSummary) => l.sections.map((s) => sectionKey(l.id, s.id));
export const TOTAL_SECTIONS = LESSONS.reduce((n, l) => n + l.sections.length, 0);

/** Download and parse one lesson's full content. */
export async function loadLesson(l: LessonSummary): Promise<Lesson> {
  const load = bodies[l.path];
  if (!load) throw new Error(`lesson file missing: ${l.path}`);
  return parseLesson(await load());
}

/** First lesson (in course order) that still has unread sections. */
export function nextUnreadLesson(read: Record<string, string>): LessonSummary | undefined {
  return LESSONS.find((l) => l.sections.some((s) => !read[sectionKey(l.id, s.id)]));
}
