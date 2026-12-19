import type { MathTopic } from '../data/types';
import { TOPIC_LABELS } from '../data/types';
import { daysBetween } from './dates';

export type PlanItem =
  | { kind: 'lesson'; lessonId: string; minutes: number; label: string }
  | { kind: 'warmup'; minutes: number; label: string }
  | { kind: 'drill'; topic: MathTopic; count: number; minutes: number; label: string }
  | { kind: 'reading'; minutes: number; label: string }
  | { kind: 'review'; count: number; minutes: number; label: string }
  | { kind: 'mock'; minutes: number; label: string }
  | { kind: 'rest'; minutes: number; label: string };

export interface PlanInput {
  now: Date;
  testDate?: string;
  dailyMinutes: number;
  weakTopics: MathTopic[]; // weakest first
  readingIsWeak: boolean;
  reviewsDue: number;
  lastMockAt?: string;
  /** number of distinct days with any practice; the first mock waits until there are a couple */
  studyDays?: number;
  /** next unread lesson; reading material comes first in the plan */
  nextLesson?: { id: string; title: string; minutes: number };
}

export const FINAL_WEEK_MOCK_DAYS = [6, 3];

/** Should today be a full mock-exam day? */
export function isMockDay(input: Pick<PlanInput, 'now' | 'testDate' | 'lastMockAt' | 'studyDays'>): boolean {
  const left = input.testDate ? daysBetween(input.now, input.testDate) : null;
  if (left !== null && left <= 2) return false;
  if (left !== null && left <= 7) return FINAL_WEEK_MOCK_DAYS.includes(left);
  if (!input.lastMockAt) return (input.studyDays ?? 2) >= 2;
  return daysBetween(input.lastMockAt, input.now) >= 7;
}

export function todaysPlan(input: PlanInput): PlanItem[] {
  const left = input.testDate ? daysBetween(input.now, input.testDate) : null;
  const reviewCount = Math.min(input.reviewsDue, 20);

  if (left !== null && left < 0) return [{ kind: 'rest', minutes: 0, label: 'Test date has passed — update it in Settings.' }];
  if (left !== null && left <= 2) {
    return [
      { kind: 'warmup', minutes: 5, label: 'Light warmup — keep it relaxed' },
      ...(reviewCount ? [{ kind: 'review' as const, count: Math.min(reviewCount, 10), minutes: 10, label: 'Light review of past misses' }] : []),
      { kind: 'rest', minutes: 0, label: left === 0 ? 'Test day! Sleep, eat, bring ID, arrive early.' : 'No new mocks. Sleep well and stay confident.' },
    ];
  }

  if (isMockDay(input)) {
    return [
      { kind: 'warmup', minutes: 5, label: 'Warmup' },
      { kind: 'mock', minutes: 107, label: 'Full timed mock exam (46 + 51 min)' },
    ];
  }

  const items: PlanItem[] = [];
  let budget = Math.max(15, input.dailyMinutes);
  if (input.nextLesson) {
    items.push({ kind: 'lesson', lessonId: input.nextLesson.id, minutes: input.nextLesson.minutes, label: `Read: ${input.nextLesson.title}` });
    budget -= input.nextLesson.minutes;
  }
  items.push({ kind: 'warmup', minutes: 5, label: 'No-calculator warmup' });
  budget = Math.max(10, budget - 5);
  const reviewMinutes = reviewCount ? Math.min(Math.ceil(reviewCount * 1.5), Math.floor(budget / 3)) : 0;
  budget -= reviewMinutes;

  const blocks: PlanItem[] = [];
  const areas: Array<MathTopic | 'reading'> = [];
  if (input.readingIsWeak) areas.push('reading');
  areas.push(...input.weakTopics);
  const nAreas = input.nextLesson ? 1 : 2;
  for (const area of areas.slice(0, nAreas)) {
    const minutes = Math.max(8, Math.floor(budget / nAreas));
    if (area === 'reading') blocks.push({ kind: 'reading', minutes, label: 'Reading passage drill' });
    else {
      const count = minutes >= 20 ? 20 : 10;
      blocks.push({ kind: 'drill', topic: area, count, minutes, label: `${TOPIC_LABELS[area]} — ${count} questions` });
    }
  }
  items.push(...blocks);
  if (reviewCount) items.push({ kind: 'review', count: reviewCount, minutes: reviewMinutes, label: `Review ${reviewCount} missed question${reviewCount === 1 ? '' : 's'}` });
  return items;
}
