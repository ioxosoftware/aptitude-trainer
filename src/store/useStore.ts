import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Attempt, ErrorType } from '../data/types';
import { applyAttempt } from '../lib/leitner';
import { dayKey } from '../lib/dates';
import { initialState, migrate, SCHEMA_VERSION } from './migrations';
import type { MockRecord, MockSession, PersistedState, Settings } from './types';

export const STORAGE_KEY = 'aptitude-trainer';

interface Actions {
  recordAttempt: (a: Attempt) => void;
  tagError: (questionId: string, at: string, errorType: ErrorType) => void;
  setSettings: (s: Partial<Settings>) => void;
  setActiveMock: (m: MockSession | null) => void;
  updateActiveMock: (fn: (m: MockSession) => MockSession) => void;
  finishMock: (record: MockRecord, attempts: Attempt[]) => void;
  recordWarmup: (correct: number, total: number) => void;
  setSectionRead: (keys: string[], read: boolean) => void;
  setLastLesson: (id: string) => void;
  replaceAll: (s: PersistedState) => void;
  resetAll: () => void;
}

export type StoreState = PersistedState & Actions;

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      ...initialState,
      recordAttempt: (a) =>
        set((s) => ({
          attempts: [...s.attempts, a],
          reviews: a.mode === 'warmup' ? s.reviews : applyAttempt(s.reviews, a.questionId, a.correct, new Date(a.at)),
        })),
      tagError: (questionId, at, errorType) =>
        set((s) => ({
          attempts: s.attempts.map((a) => (a.questionId === questionId && a.at === at ? { ...a, errorType } : a)),
        })),
      setSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      setActiveMock: (activeMock) => set({ activeMock }),
      updateActiveMock: (fn) => set((s) => (s.activeMock ? { activeMock: fn(s.activeMock) } : {})),
      finishMock: (record, attempts) =>
        set((s) => {
          let reviews = s.reviews;
          for (const a of attempts) reviews = applyAttempt(reviews, a.questionId, a.correct, new Date(a.at));
          return { mocks: [...s.mocks, record], attempts: [...s.attempts, ...attempts], reviews, activeMock: null };
        }),
      recordWarmup: (correct, total) =>
        set((s) => {
          const day = dayKey();
          const existing = s.warmups.find((w) => w.day === day);
          const warmups = existing
            ? s.warmups.map((w) => (w.day === day ? { day, correct: Math.max(w.correct, correct), total: Math.max(w.total, total) } : w))
            : [...s.warmups, { day, correct, total }];
          return { warmups };
        }),
      setSectionRead: (keys, read) =>
        set((s) => {
          const readSections = { ...s.readSections };
          const now = new Date().toISOString();
          for (const k of keys) {
            if (read) readSections[k] = readSections[k] ?? now;
            else delete readSections[k];
          }
          return { readSections };
        }),
      setLastLesson: (lastLessonId) => set({ lastLessonId }),
      replaceAll: (state) => set({ ...state }),
      resetAll: () => set({ ...initialState }),
    }),
    {
      name: STORAGE_KEY,
      version: SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage),
      migrate: (persisted, version) => migrate(persisted, version),
      partialize: (s): PersistedState => ({
        attempts: s.attempts,
        reviews: s.reviews,
        mocks: s.mocks,
        activeMock: s.activeMock,
        warmups: s.warmups,
        settings: s.settings,
        readSections: s.readSections,
        lastLessonId: s.lastLessonId,
      }),
    },
  ),
);

export function snapshot(): PersistedState {
  const s = useStore.getState();
  return {
    attempts: s.attempts,
    reviews: s.reviews,
    mocks: s.mocks,
    activeMock: s.activeMock,
    warmups: s.warmups,
    settings: s.settings,
    readSections: s.readSections,
    lastLessonId: s.lastLessonId,
  };
}
