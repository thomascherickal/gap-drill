export const score = ({ asked, of, rating }) =>
  of > 0 ? Math.round((asked / of) * (4 - rating) * 10000) / 10000 : 0;

export const byPriority = (gaps) => [...gaps].sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));

/** Weighted round robin across decks, so a bigger gap comes up more often. */
export function mix(cards, weightOf) {
  const piles = new Map();
  for (const card of cards) {
    if (!piles.has(card.deckId)) piles.set(card.deckId, { cards: [], weight: weightOf(card.deckId), credit: 0 });
    piles.get(card.deckId).cards.push(card);
  }
  const out = [];
  while (out.length < cards.length) {
    const live = [...piles.values()].filter((p) => p.cards.length);
    for (const p of live) p.credit += p.weight;
    const next = live.reduce((best, p) => (p.credit > best.credit ? p : best));
    next.credit -= live.reduce((sum, p) => sum + p.weight, 0);
    out.push(next.cards.shift());
  }
  return out;
}
