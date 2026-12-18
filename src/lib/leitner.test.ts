import { applyAttempt, dueCards, onCorrect, onMiss, type ReviewCard } from './leitner';
import { addDays } from './dates';

const t0 = new Date('2026-01-01T12:00:00');

describe('leitner schedule', () => {
  it('a miss puts the card in box 0 due tomorrow', () => {
    const c = onMiss(undefined, 'q1', t0);
    expect(c.box).toBe(0);
    expect(new Date(c.due).getTime()).toBe(addDays(t0, 1).getTime());
    expect(c.misses).toBe(1);
  });

  it('walks 1 → 3 → 7 → 14 days and retires after two correct at 14 days', () => {
    let c: ReviewCard = onMiss(undefined, 'q1', t0);
    let now = t0;
    const intervals: number[] = [];
    for (let i = 0; i < 5 && !c.retired; i++) {
      now = new Date(c.due);
      const before = now.getTime();
      c = onCorrect(c, now);
      if (!c.retired) intervals.push(Math.round((new Date(c.due).getTime() - before) / 86_400_000));
    }
    expect(intervals).toEqual([3, 7, 14, 14]);
    // fifth correct (second at top box) retires
    c = onCorrect(c, new Date(c.due));
    expect(c.retired).toBe(true);
  });

  it('ignores correct answers before the card is due', () => {
    const c = onMiss(undefined, 'q1', t0);
    expect(onCorrect(c, t0)).toBe(c);
  });

  it('a miss at the top box sends it back to box 0', () => {
    let cards = applyAttempt({}, 'q1', false, t0);
    cards = { q1: { ...cards.q1, box: 3, topStreak: 1 } };
    cards = applyAttempt(cards, 'q1', false, t0);
    expect(cards.q1.box).toBe(0);
    expect(cards.q1.topStreak).toBe(0);
  });

  it('correct answers on unknown questions do not create cards', () => {
    expect(applyAttempt({}, 'q9', true, t0)).toEqual({});
  });

  it('dueCards returns only due, unretired cards', () => {
    const cards = applyAttempt({}, 'a', false, t0);
    expect(dueCards(cards, t0)).toHaveLength(0);
    expect(dueCards(cards, addDays(t0, 1))).toHaveLength(1);
  });
});
