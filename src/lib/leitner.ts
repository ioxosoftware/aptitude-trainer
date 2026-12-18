import { addDays } from './dates';

/** Leitner boxes: 1 day → 3 days → 7 days → 14 days. Two correct in a row at 14 days retires the item. */
export const BOX_DAYS = [1, 3, 7, 14] as const;
export const TOP_BOX = BOX_DAYS.length - 1;
export const RETIRE_AFTER = 2;

export interface ReviewCard {
  questionId: string;
  box: number;
  due: string; // ISO
  topStreak: number;
  retired: boolean;
  misses: number;
}

export function onMiss(card: ReviewCard | undefined, questionId: string, now: Date): ReviewCard {
  return {
    questionId,
    box: 0,
    due: addDays(now, BOX_DAYS[0]).toISOString(),
    topStreak: 0,
    retired: false,
    misses: (card?.misses ?? 0) + 1,
  };
}

export function isDue(card: ReviewCard, now: Date): boolean {
  return !card.retired && new Date(card.due).getTime() <= now.getTime();
}

/** A correct answer only moves the card forward when it was due (early practice doesn't count). */
export function onCorrect(card: ReviewCard, now: Date): ReviewCard {
  if (card.retired || !isDue(card, now)) return card;
  if (card.box >= TOP_BOX) {
    const topStreak = card.topStreak + 1;
    if (topStreak >= RETIRE_AFTER) return { ...card, topStreak, retired: true };
    return { ...card, topStreak, due: addDays(now, BOX_DAYS[TOP_BOX]).toISOString() };
  }
  const box = card.box + 1;
  return { ...card, box, topStreak: box === TOP_BOX ? 0 : card.topStreak, due: addDays(now, BOX_DAYS[box]).toISOString() };
}

export function applyAttempt(
  cards: Record<string, ReviewCard>,
  questionId: string,
  correct: boolean,
  now: Date,
): Record<string, ReviewCard> {
  const card = cards[questionId];
  if (!correct) return { ...cards, [questionId]: onMiss(card, questionId, now) };
  if (!card) return cards;
  const next = onCorrect(card, now);
  return next === card ? cards : { ...cards, [questionId]: next };
}

export function dueCards(cards: Record<string, ReviewCard>, now: Date): ReviewCard[] {
  return Object.values(cards)
    .filter((c) => isDue(c, now))
    .sort((a, b) => a.due.localeCompare(b.due));
}
