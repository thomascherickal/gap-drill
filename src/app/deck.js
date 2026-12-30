import { h, button } from '../core/dom.js';
import { ready } from '../rules/queue.js';
import { isSticky } from '../rules/schedule.js';
import { importSection } from './import.js';
import { remove, restore } from './actions.js';

const item = (card) => h('li', null,
  h('a', { href: `#/card/${card.deckId}/${card.id}` }, card.front),
  !ready(card) && h('span', { class: 'chip warn' }, 'Needs an answer'),
  isSticky(card) && h('span', { class: 'chip bad' }, 'Sticky: rewrite or split it'),
  card.due && h('span', { class: 'chip' }, `Due ${card.due}`));

export function deckScreen(ctx, [id]) {
  const deck = ctx.store.data.decks.find((d) => d.id === id);
  if (!deck) return [h('h1', null, 'That deck is gone'), h('a', { href: '#/gaps' }, 'Back to My Gaps')];
  const cards = ctx.store.data.cards.filter((c) => c.deckId === id);
  const drop = async () => {
    await remove(ctx, `${deck.name} deck deleted.`, (kind, r) => r.id === id || r.deckId === id);
    ctx.go('gaps');
  };
  const original = async () => {
    await restore(ctx, deck);
    ctx.toast('Original deck restored. Unchanged cards kept their progress.');
    ctx.rerender();
  };
  return [
    h('h1', null, deck.name),
    h('p', { class: 'row' }, h('a', { class: 'btn primary', href: `#/card/${id}` }, 'Add a card'),
      deck.starter && button('Restore original deck', original)),
    cards.length ? h('ul', { class: 'card cards' }, cards.map(item)) : h('p', { class: 'card empty' }, 'No cards yet.'),
    importSection(ctx, deck),
    button('Delete this deck', drop, 'danger'),
  ];
}
