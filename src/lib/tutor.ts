import type { Question } from '../data/types';

/** Hook for a future AI tutor. v1 ships a no-op; no network calls, no keys. */
export interface Tutor {
  readonly available: boolean;
  explain(question: Question, chosenAnswer: number | null): Promise<string>;
}

export const noopTutor: Tutor = {
  available: false,
  explain: async () => '',
};
