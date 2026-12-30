import { addDays, studyDay } from '../rules/dates.js';
import { fresh } from '../rules/schedule.js';
import { STARTERS } from '../decks/index.js';

const GAPS = [['sql', 'SQL', 14, 1], ['docker', 'Docker', 10, 0], ['python', 'Python', 16, 3]];
const DECKS = [['sql', 'SQL'], ['docker', 'Cloud and Containers'], ['python', 'Python']];

export function sample(now) {
  const today = studyDay(now);
  const tag = { updatedAt: now, sample: true };
  const cards = DECKS.flatMap(([key, starter]) => STARTERS[starter].slice(0, 6).map(([front, back], i) => ({
    id: `sample-${key}-${i}`, deckId: `sample-d-${key}`, front, back, tags: '', ...fresh(), origin: i + 1,
    ...(i < 3 ? { interval: 3, reps: 2, due: addDays(today, i - 1) } : {}), ...tag,
  })));
  return {
    gaps: GAPS.map(([key, name, asked, rating]) => ({ id: `sample-g-${key}`, name, asked, of: 20, rating, ...tag })),
    decks: DECKS.map(([key, starter]) => ({ id: `sample-d-${key}`, gapId: `sample-g-${key}`, name: starter, starter, ...tag })),
    cards,
    reviews: ['Good', 'Good', 'Again', 'Good', 'Easy'].map((rating, i) => ({
      id: `sample-r-${i}`, cardId: `sample-sql-${i}`, gapId: 'sample-g-sql', day: addDays(today, -1 - (i % 3)),
      rating, introduced: false, overdue: false, ...tag,
    })),
  };
}
