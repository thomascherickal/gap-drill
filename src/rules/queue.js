import { daysBetween } from './dates.js';
import { mix, score } from './order.js';

export const OVERDUE_CAP = 60;
export const ready = (card) => card.back.trim() !== '';

const weights = (gaps, decks) => (deckId) => {
  const deck = decks.find((d) => d.id === deckId);
  const gap = gaps.find((g) => g.id === deck?.gapId);
  return (gap ? score(gap) : 0) + 0.5;
};

/** Due cards first, most overdue first, then new ones. Nothing here ever scolds. */
export function buildSession({ cards, decks, gaps, reviews }, today, newPerDay) {
  const weightOf = weights(gaps, decks);
  const usable = cards.filter(ready);
  const todays = reviews.filter((r) => r.day === today);
  const pool = usable.filter((c) => c.due && c.due <= today);
  const due = [...new Set(pool.map((c) => c.due))].sort()
    .flatMap((date) => mix(pool.filter((c) => c.due === date), weightOf));
  const overdue = due.filter((c) => c.due < today);
  const room = Math.max(0, OVERDUE_CAP - todays.filter((r) => r.overdue).length);
  const kept = [...overdue.slice(0, room), ...due.filter((c) => c.due === today)];
  const newRoom = Math.max(0, newPerDay - todays.filter((r) => r.introduced).length);
  const added = mix(usable.filter((c) => !c.due), weightOf).slice(0, newRoom);
  const last = reviews.map((r) => r.day).sort().at(-1);
  const away = Boolean(last) && daysBetween(last, today) > 2;
  return {
    ids: [...kept, ...added].map((c) => c.id),
    welcome: overdue.length > OVERDUE_CAP || (away && overdue.length > 0),
  };
}
