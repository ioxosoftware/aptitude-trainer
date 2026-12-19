import type { Attempt } from '../data/types';
import type { ReviewCard } from '../lib/leitner';
import type { ReadingBlock } from '../lib/mock';

export type Theme = 'system' | 'light' | 'dark';

export interface Settings {
  testDate?: string; // YYYY-MM-DD
  dailyMinutes: number;
  theme: Theme;
}

export type MockPhase = 'math' | 'break' | 'reading' | 'done';

export interface MockSession {
  id: string;
  startedAt: string;
  phase: MockPhase;
  mathIds: string[];
  readingBlocks: ReadingBlock[];
  /** answers by question id */
  answers: Record<string, number | null>;
  flagged: string[];
  /** ms spent per question id */
  timeSpent: Record<string, number>;
  /** wall-clock ms when the current section/break started */
  phaseStartedAt: number;
  mathEndedAt?: number;
  readingEndedAt?: number;
}

export interface MockRecord {
  id: string;
  at: string;
  mathIds: string[];
  readingIds: string[];
  passageIds: string[];
  answers: Record<string, number | null>;
  timeSpent: Record<string, number>;
  mathCorrect: number;
  readingCorrect: number;
  mathTotal: number;
  readingTotal: number;
  mathMs: number;
  readingMs: number;
}

export interface WarmupRecord {
  day: string;
  correct: number;
  total: number;
}

export interface PersistedState {
  attempts: Attempt[];
  reviews: Record<string, ReviewCard>;
  mocks: MockRecord[];
  activeMock: MockSession | null;
  warmups: WarmupRecord[];
  settings: Settings;
  /** sectionKey (lessonId#sectionId) -> ISO time it was marked read */
  readSections: Record<string, string>;
  lastLessonId?: string;
}
