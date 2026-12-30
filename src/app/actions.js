import { newId } from '../core/files.js';
import { fresh } from '../rules/schedule.js';
import { restoreDeck } from '../rules/restore.js';
import { STARTERS } from '../decks/index.js';

/** Cards and decks whose parent is gone go with it. */
export function repair(doc) {
  doc.decks = doc.decks.filter((d) => doc.gaps.some((g) => g.id === d.gapId));
  doc.cards = doc.cards.filter((c) => doc.decks.some((d) => d.id === c.deckId));
}

export const newCard = (now, deckId, fields) =>
  ({ id: newId(), deckId, front: '', back: '', tags: '', ...fresh(), updatedAt: now, ...fields });

/** The person's own work inside a sample deck makes it theirs, so it survives removing samples. */
export function claim(doc, deckId) {
  const deck = doc.decks.find((d) => d.id === deckId);
  deck.sample = false;
  doc.gaps.find((g) => g.id === deck.gapId).sample = false;
}

export async function addDeck(ctx, gap, starter) {
  const id = newId();
  const now = ctx.now();
  await ctx.store.update((d) => {
    d.decks.push({ id, gapId: gap.id, name: starter ?? gap.name, starter, updatedAt: now });
    d.cards.push(...(STARTERS[starter] ?? []).map(([front, back], i) => newCard(now, id, { front, back, origin: i + 1 })));
    d.gaps.find((g) => g.id === gap.id).sample = false;
  });
  return id;
}

export const restore = (ctx, deck) => ctx.store.update((d) => {
  const mine = d.cards.filter((c) => c.deckId === deck.id);
  const back = restoreDeck(mine, STARTERS[deck.starter], () => newCard(ctx.now(), deck.id, {}));
  d.cards = [...d.cards.filter((c) => c.deckId !== deck.id), ...back];
});

/** Removes records and offers to put them back. `pick` returns true for what goes. */
export async function remove(ctx, message, pick) {
  const gone = {};
  await ctx.store.update((d) => {
    for (const name of ['gaps', 'decks', 'cards']) {
      gone[name] = d[name].filter((r) => pick(name, r, d));
      d[name] = d[name].filter((r) => !gone[name].includes(r));
    }
  });
  ctx.toast(message, async () => {
    await ctx.store.update((d) => {
      for (const [name, records] of Object.entries(gone)) d[name].push(...records);
    });
    ctx.rerender();
  });
}
