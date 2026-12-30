import { addDays, daysBetween } from './dates.js';
import { ready } from './queue.js';

/** Cards due on each of the next 14 days. Anything overdue counts for today. */
export function forecast(cards, today) {
  const days = Array.from({ length: 14 }, (_, i) => ({ day: addDays(today, i), count: 0 }));
  for (const card of cards) {
    if (!card.due || !ready(card)) continue;
    const slot = days[Math.max(0, daysBetween(today, card.due))];
    if (slot) slot.count += 1;
  }
  return days;
}

/** Share of Good or Easy ratings in the last 30 days for one gap, or null with no ratings. */
export function recall(reviews, gapId, today) {
  const recent = reviews.filter((r) => r.gapId === gapId && daysBetween(r.day, today) < 30);
  if (!recent.length) return null;
  return Math.round((recent.filter((r) => r.rating === 'Good' || r.rating === 'Easy').length * 100) / recent.length);
}

export const recallLine = (name, percent) =>
  percent === null
    ? `No ${name} cards rated in the last 30 days.`
    : `You recalled ${percent}% of ${name} cards in the last 30 days.`;

export const daysPractised = (reviews) => new Set(reviews.map((r) => r.day)).size;
