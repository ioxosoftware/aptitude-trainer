import { z } from 'zod';
import { ERROR_TYPES } from '../data/types';
import { migrate, SCHEMA_VERSION } from '../store/migrations';
import type { PersistedState } from '../store/types';

const attempt = z.object({
  questionId: z.string(),
  correct: z.boolean(),
  chosen: z.number().nullable(),
  ms: z.number(),
  at: z.string(),
  mode: z.enum(['drill', 'mock', 'review', 'warmup']),
  errorType: z.enum(ERROR_TYPES).optional(),
});

const backupSchema = z.object({
  app: z.literal('aptitude-trainer'),
  schemaVersion: z.number().int(),
  exportedAt: z.string(),
  state: z.object({
    attempts: z.array(attempt),
    reviews: z.record(z.string(), z.object({
      questionId: z.string(), box: z.number(), due: z.string(), topStreak: z.number(), retired: z.boolean(), misses: z.number(),
    })),
    mocks: z.array(z.any()),
    activeMock: z.any().nullable().optional(),
    warmups: z.array(z.object({ day: z.string(), correct: z.number(), total: z.number() })),
    settings: z.object({
      testDate: z.string().optional(),
      dailyMinutes: z.number(),
      theme: z.enum(['system', 'light', 'dark']),
    }),
    readSections: z.record(z.string(), z.string()),
    lastLessonId: z.string().optional(),
  }).partial(),
});

export function makeBackup(state: PersistedState, now: Date = new Date()): string {
  return JSON.stringify({ app: 'aptitude-trainer', schemaVersion: SCHEMA_VERSION, exportedAt: now.toISOString(), state }, null, 1);
}

export function parseBackup(json: string): PersistedState {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error('That file is not valid JSON.');
  }
  const parsed = backupSchema.safeParse(data);
  if (!parsed.success) throw new Error('That file is not an Aptitude Trainer backup.');
  if (parsed.data.schemaVersion > SCHEMA_VERSION) throw new Error('This backup is from a newer version of the app.');
  return migrate(parsed.data.state, parsed.data.schemaVersion);
}
