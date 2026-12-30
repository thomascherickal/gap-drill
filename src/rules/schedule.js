import { addDays } from './dates.js';

export const RATINGS = ['Again', 'Hard', 'Good', 'Easy'];
export const MAX_INTERVAL = 180;
export const MIN_EASE = 1.3;
export const STICKY_AT = 4;
export const fresh = () => ({ interval: 0, ease: 2.5, reps: 0, due: '', againTotal: 0 });

const half = (x) => Math.floor(x + 0.5 + 1e-9);
const cents = (x) => Math.round(x * 100) / 100;

// Each rule returns [interval, ease change, reps], using the ease from before the rating.
const RULES = {
  Again: () => [0, -0.2, 0],
  Hard: ({ interval, reps }) => [reps === 0 ? 1 : Math.max(interval + 1, half(interval * 1.2)), -0.15, reps + 1],
  Good: ({ interval, ease, reps }) => [reps === 0 ? 1 : reps === 1 ? 3 : half(interval * ease), 0, reps + 1],
  Easy: ({ interval, ease, reps }) => [reps === 0 ? 4 : half(interval * ease * 1.3), 0.15, reps + 1],
};

export function rate(card, rating, today) {
  const [raw, change, reps] = RULES[rating](card);
  const interval = Math.min(raw, MAX_INTERVAL);
  return {
    interval,
    reps,
    ease: Math.max(MIN_EASE, cents(card.ease + change)),
    due: addDays(today, interval),
    againTotal: card.againTotal + (rating === 'Again' ? 1 : 0),
  };
}

export const isSticky = (card) => card.againTotal >= STICKY_AT;

export const when = (interval) =>
  interval === 0 ? 'again today' : interval === 1 ? 'tomorrow' : `in ${interval} days`;

/** Where an Again card goes back: after at least 3 other cards, or last. */
export const requeue = (queue, id) => queue.toSpliced(Math.min(3, queue.length), 0, id);
