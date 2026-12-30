import { addDays, studyDay } from '../rules/dates.js';
import { fresh } from '../rules/schedule.js';
import { STARTERS } from '../decks/index.js';
import { GAPS, RATED } from './sample-gaps.js';
import { WEB_CARDS } from './sample-cards-web.js';
import { INFRA_CARDS } from './sample-cards-infra.js';
import { DATA_CARDS } from './sample-cards-data.js';

const OWN = { ...WEB_CARDS, ...INFRA_CARDS, ...DATA_CARDS };
const FIRST = ['sql', 'docker', 'python'];

// The first three starter decks show six cards; the others show the whole starter deck.
const pairsOf = ([key, , , , starter]) => (starter ? STARTERS[starter].slice(0, FIRST.includes(key) ? 6 : 15) : OWN[key]);
// Starter cards 1-3 and hand-written cards 1-2 have been seen before; some are due, some overdue.
const seen = (starter, i, today) => (i < (starter ? 3 : 2) ? { interval: 3, reps: 2, due: addDays(today, starter ? i - 1 : i * 3 - 2) } : {});

export function sample(now) {
  const today = studyDay(now);
  const tag = { updatedAt: now, sample: true };
  const cards = GAPS.flatMap((gap) => pairsOf(gap).map(([front, back], i) => ({
    id: `sample-${gap[0]}-${i}`, deckId: `sample-d-${gap[0]}`, front, back, tags: '', ...fresh(),
    ...(gap[4] ? { origin: i + 1 } : {}), ...seen(gap[4], i, today), ...tag,
  })));
  const review = (key, i, day, rating, n) => ({
    id: `sample-r-${n}`, cardId: `sample-${key}-${i}`, gapId: `sample-g-${key}`, day, rating, introduced: false, overdue: false, ...tag,
  });
  return {
    gaps: GAPS.map(([key, name, asked, rating]) => ({ id: `sample-g-${key}`, name, asked, of: 20, rating, ...tag })),
    decks: GAPS.map(([key, name, , , starter]) => ({ id: `sample-d-${key}`, gapId: `sample-g-${key}`, name: starter ?? name, ...(starter ? { starter } : {}), ...tag })),
    cards,
    reviews: [
      ...['Good', 'Good', 'Again', 'Good', 'Easy'].map((rating, i) => review('sql', i, addDays(today, -1 - (i % 3)), rating, i)),
      ...RATED.map(([key, i, ago, rating], n) => review(key, i, addDays(today, -ago), rating, n + 5)),
    ],
  };
}
