import { parseLesson, sectionKey, type Lesson } from '../lib/lessons/parse';
import { UNITS } from './units';

const files = import.meta.glob<string>('./lessons/**/*.md', { eager: true, query: '?raw', import: 'default' });

const unitOrder = new Map(UNITS.map((u, i) => [u.id, i]));

/** All lessons in course order (unit order, then lesson order). */
export const LESSONS: Lesson[] = Object.values(files)
  .map((raw) => parseLesson(raw))
  .sort((a, b) => (unitOrder.get(a.unit)! - unitOrder.get(b.unit)!) || a.order - b.order);

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonsInUnit = (unit: string) => LESSONS.filter((l) => l.unit === unit);
export const allSectionKeys = (l: Lesson) => l.sections.map((s) => sectionKey(l.id, s.id));
export const TOTAL_SECTIONS = LESSONS.reduce((n, l) => n + l.sections.length, 0);

/** First lesson (in course order) that still has unread sections. */
export function nextUnreadLesson(read: Record<string, string>): Lesson | undefined {
  return LESSONS.find((l) => l.sections.some((s) => !read[sectionKey(l.id, s.id)]));
}
