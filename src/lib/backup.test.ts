import { makeBackup, parseBackup } from './backup';
import { initialState } from '../store/migrations';

describe('backup', () => {
  it('round-trips state', () => {
    const state = {
      ...initialState,
      attempts: [{ questionId: 'q', correct: false, chosen: 1, ms: 5000, at: '2026-01-01T00:00:00.000Z', mode: 'drill' as const, errorType: 'sign' as const }],
      settings: { ...initialState.settings, testDate: '2027-02-01' },
      readSections: { 'lin-1#intro': '2026-01-01T00:00:00.000Z' },
      lastLessonId: 'lin-1',
    };
    expect(parseBackup(makeBackup(state))).toEqual(state);
  });
  it('rejects junk', () => {
    expect(() => parseBackup('nope')).toThrow(/JSON/);
    expect(() => parseBackup('{"a":1}')).toThrow(/backup/);
  });
  it('fills defaults when migrating old data', () => {
    const old = JSON.stringify({ app: 'aptitude-trainer', schemaVersion: 0, exportedAt: 'x', state: { attempts: [] } });
    expect(parseBackup(old).settings.dailyMinutes).toBe(45);
    expect(parseBackup(old).readSections).toEqual({});
  });
});
