import { newId } from '../core/files.js';
import { rate, requeue } from '../rules/schedule.js';
import { studyDay } from '../rules/dates.js';

/** Saves one rating and moves the queue on, keeping what is needed to undo it. */
export async function answer(ctx, card, rating) {
  const s = ctx.session;
  const now = ctx.now();
  const day = studyDay(now);
  const id = newId();
  s.undo = { card: { ...card }, reviewId: id, queue: s.queue, done: s.done };
  s.queue = rating === 'Again' ? requeue(s.queue.slice(1), card.id) : s.queue.slice(1);
  s.done += 1;
  s.shown = false;
  s.over = now >= s.until && s.queue.length > 0;
  await ctx.store.update((d) => {
    const gapId = d.decks.find((x) => x.id === card.deckId).gapId;
    Object.assign(d.cards.find((c) => c.id === card.id), rate(card, rating, day), { updatedAt: now });
    d.reviews.push({
      id, cardId: card.id, gapId, day, rating, introduced: !card.due,
      overdue: Boolean(card.due) && card.due < day, updatedAt: now, sample: card.sample,
    });
  });
}

export async function undo(ctx) {
  const s = ctx.session;
  if (!s.undo) return;
  const { card, reviewId, queue, done } = s.undo;
  Object.assign(s, { queue, done, undo: null, over: false, shown: false });
  await ctx.store.update((d) => {
    d.cards = d.cards.map((c) => (c.id === card.id ? card : c));
    d.reviews = d.reviews.filter((r) => r.id !== reviewId);
  });
  ctx.announce('Last rating undone.');
}
