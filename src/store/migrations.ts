import type { PersistedState } from './types';

export const SCHEMA_VERSION = 1;

export const initialState: PersistedState = {
  attempts: [],
  reviews: {},
  mocks: [],
  activeMock: null,
  warmups: [],
  settings: { dailyMinutes: 45, theme: 'system' },
};

/**
 * Upgrade persisted data from an older schema version. Add a case per version bump;
 * each step takes version N data and returns version N+1.
 */
export function migrate(persisted: unknown, fromVersion: number): PersistedState {
  let state = (persisted ?? {}) as Partial<PersistedState>;
  if (fromVersion < 1) {
    // v0 -> v1: fill any missing collections
    state = { ...initialState, ...state, settings: { ...initialState.settings, ...(state.settings ?? {}) } };
  }
  return { ...initialState, ...state } as PersistedState;
}
