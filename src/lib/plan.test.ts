import { isMockDay, todaysPlan, type PlanInput } from './plan';

const base: PlanInput = {
  now: new Date('2027-01-10T09:00:00'),
  dailyMinutes: 45,
  weakTopics: ['quadratics', 'series'],
  readingIsWeak: false,
  reviewsDue: 4,
  lastMockAt: '2027-01-08T09:00:00',
};

describe('study plan', () => {
  it('normal day: warmup, two weakest topics, then reviews', () => {
    const p = todaysPlan(base);
    expect(p.map((i) => i.kind)).toEqual(['warmup', 'drill', 'drill', 'review']);
    expect(p[1]).toMatchObject({ topic: 'quadratics' });
    expect(p[2]).toMatchObject({ topic: 'series' });
  });

  it('mock every 7 days', () => {
    expect(isMockDay({ ...base, lastMockAt: '2027-01-03T09:00:00' })).toBe(true);
    expect(isMockDay({ ...base, lastMockAt: '2027-01-05T09:00:00' })).toBe(false);
    expect(isMockDay({ ...base, lastMockAt: undefined })).toBe(true);
    expect(isMockDay({ ...base, lastMockAt: undefined, studyDays: 0 })).toBe(false);
  });

  it('final week: mocks only on days -6 and -3', () => {
    for (let left = 7; left >= 0; left--) {
      const test = new Date(base.now);
      test.setDate(test.getDate() + left);
      const mock = isMockDay({ now: base.now, testDate: test.toISOString(), lastMockAt: '2026-12-01T00:00:00' });
      expect([left, mock]).toEqual([left, left === 6 || left === 3]);
    }
  });

  it('last two days: no mock, light review only', () => {
    const p = todaysPlan({ ...base, testDate: '2027-01-12', lastMockAt: undefined });
    expect(p.some((i) => i.kind === 'mock' || i.kind === 'drill')).toBe(false);
    expect(p.at(-1)?.kind).toBe('rest');
  });

  it('puts the next unread lesson first, then one weak area', () => {
    const p = todaysPlan({ ...base, nextLesson: { id: 'linear-1', title: 'Solving linear equations', minutes: 12 } });
    expect(p.map((i) => i.kind)).toEqual(['lesson', 'warmup', 'drill', 'review']);
    expect(p[0]).toMatchObject({ lessonId: 'linear-1' });
  });

  it('includes reading when it is weak', () => {
    const p = todaysPlan({ ...base, readingIsWeak: true });
    expect(p[1].kind).toBe('reading');
  });
});
