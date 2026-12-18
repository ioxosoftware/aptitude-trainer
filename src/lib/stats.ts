import type { Attempt, ErrorType, MathTopic, Question, ReadingSkill } from '../data/types';
import { MATH_TOPICS, READING_SKILLS } from '../data/types';
import { dayKey, daysBetween } from './dates';

export interface AreaStat {
  key: string;
  attempts: number;
  correct: number;
  accuracy: number | null; // 0..1
  avgMs: number | null;
}

type Lookup = (id: string) => Question | undefined;

function summarize(key: string, list: Attempt[]): AreaStat {
  const correct = list.filter((a) => a.correct).length;
  return {
    key,
    attempts: list.length,
    correct,
    accuracy: list.length ? correct / list.length : null,
    avgMs: list.length ? list.reduce((s, a) => s + a.ms, 0) / list.length : null,
  };
}

const scored = (attempts: Attempt[]) => attempts.filter((a) => a.mode !== 'warmup');

export function statsByTopic(attempts: Attempt[], lookup: Lookup): Record<MathTopic, AreaStat> {
  const groups = Object.fromEntries(MATH_TOPICS.map((t) => [t, [] as Attempt[]])) as Record<MathTopic, Attempt[]>;
  for (const a of scored(attempts)) {
    const q = lookup(a.questionId);
    if (q?.section === 'math') groups[q.topic].push(a);
  }
  return Object.fromEntries(MATH_TOPICS.map((t) => [t, summarize(t, groups[t])])) as Record<MathTopic, AreaStat>;
}

export function statsBySkill(attempts: Attempt[], lookup: Lookup): Record<ReadingSkill, AreaStat> {
  const groups = Object.fromEntries(READING_SKILLS.map((t) => [t, [] as Attempt[]])) as Record<ReadingSkill, Attempt[]>;
  for (const a of scored(attempts)) {
    const q = lookup(a.questionId);
    if (q?.section === 'reading') groups[q.skill].push(a);
  }
  return Object.fromEntries(READING_SKILLS.map((t) => [t, summarize(t, groups[t])])) as Record<ReadingSkill, AreaStat>;
}

export function errorTally(attempts: Attempt[]): { type: ErrorType; count: number; share: number }[] {
  const tagged = attempts.filter((a) => !a.correct && a.errorType);
  const counts = new Map<ErrorType, number>();
  for (const a of tagged) counts.set(a.errorType!, (counts.get(a.errorType!) ?? 0) + 1);
  return [...counts.entries()]
    .map(([type, count]) => ({ type, count, share: count / tagged.length }))
    .sort((a, b) => b.count - a.count);
}

/** Consecutive study days ending today (or yesterday, so the streak isn't lost before you study today). */
export function studyStreak(attempts: Attempt[], now: Date = new Date()): number {
  const days = new Set(attempts.map((a) => dayKey(a.at)));
  let offset = days.has(dayKey(now)) ? 0 : 1;
  let streak = 0;
  for (;;) {
    const d = new Date(now);
    d.setDate(d.getDate() - offset);
    if (!days.has(dayKey(d))) return streak;
    streak++;
    offset++;
  }
}

export function minutesStudiedOn(attempts: Attempt[], day: string): number {
  return attempts.filter((a) => dayKey(a.at) === day).reduce((s, a) => s + a.ms, 0) / 60000;
}

export function daysUntil(testDate: string | undefined, now: Date = new Date()): number | null {
  if (!testDate) return null;
  return daysBetween(now, testDate);
}

/** Ranks weakest areas: lowest accuracy first; areas with fewer than `minAttempts` count as untested (treated as 50%). */
export function weakestTopics(stats: Record<MathTopic, AreaStat>, n: number, minAttempts = 5): MathTopic[] {
  return (Object.values(stats) as AreaStat[])
    .map((s) => ({ key: s.key as MathTopic, score: s.attempts >= minAttempts ? s.accuracy! : 0.5 - 0.001 * s.attempts }))
    .sort((a, b) => a.score - b.score)
    .slice(0, n)
    .map((s) => s.key);
}
