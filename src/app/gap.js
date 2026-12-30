import { h, button, field, select } from '../core/dom.js';
import { RATING_CHOICES, whole } from './gaps.js';
import { deckChoices } from './deck-choices.js';
import { remove } from './actions.js';

export function gapScreen(ctx, [id]) {
  const gap = ctx.store.data.gaps.find((g) => g.id === id);
  if (!gap) return [h('h1', null, 'That gap is gone'), h('a', { href: '#/gaps' }, 'Back to My Gaps')];
  const name = h('input', { maxlength: 60, value: gap.name });
  const asked = h('input', { type: 'number', min: 0, value: gap.asked });
  const of = h('input', { type: 'number', min: 1, value: gap.of });
  const rating = select(gap.rating, RATING_CHOICES);
  const save = () => ctx.store.update((d) => {
    const total = Math.max(1, whole(of.value));
    Object.assign(d.gaps.find((g) => g.id === id), {
      name: name.value.trim() || gap.name, asked: whole(asked.value, total), of: total,
      rating: Number(rating.value), updatedAt: ctx.now(), sample: false,
    });
  });
  for (const input of [name, asked, of, rating]) input.addEventListener('change', save);
  const drop = async () => {
    const decks = ctx.store.data.decks.filter((d) => d.gapId === id).map((d) => d.id);
    await remove(ctx, `${gap.name} deleted.`, (kind, r) => r.id === id || r.gapId === id || decks.includes(r.deckId));
    ctx.go('gaps');
  };
  const decks = ctx.store.data.decks.filter((d) => d.gapId === id);
  return [
    h('h1', null, gap.name),
    h('section', { class: 'card' }, field('Skill', name),
      h('div', { class: 'grid' }, field('Postings that asked for it', asked), field('Postings you read', of),
        field('How well you know it', rating))),
    h('section', { class: 'card' }, h('h2', null, 'Decks'),
      h('p', { class: 'row' }, decks.map((d) => h('a', { class: 'btn', href: `#/deck/${d.id}` }, d.name))),
      deckChoices(ctx, gap)),
    button('Delete this gap', drop, 'danger'),
  ];
}
