import { fresh } from './schedule.js';

/**
 * Puts a starter deck back. Unchanged cards keep their progress, edited ones are reset,
 * removed ones return, and cards the person added stay.
 */
export function restoreDeck(current, originals, make) {
  const own = current.filter((c) => !c.origin);
  const restored = originals.map(([front, back], i) => {
    const origin = i + 1;
    const card = current.find((c) => c.origin === origin);
    if (card && card.front === front && card.back === back) return card;
    return { ...make(), ...card, ...fresh(), front, back, origin };
  });
  return [...restored, ...own];
}
