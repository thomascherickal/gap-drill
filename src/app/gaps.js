import { h, button, field, select } from '../core/dom.js';
import { newId } from '../core/files.js';
import { emptyState } from '../ui/empty.js';
import { byPriority, score } from '../rules/order.js';
import { deckChoices } from './deck-choices.js';

export const RATING_CHOICES = [0, 1, 2, 3, 4].map((n) => [n, `${n} of 4`]);
export const whole = (value, max = 9999) => Math.min(max, Math.max(0, Math.round(Number(value)) || 0));

function addForm(ctx) {
  const name = h('input', { required: true, maxlength: 60, autocomplete: 'off' });
  const asked = h('input', { type: 'number', min: 0, inputmode: 'numeric', value: 10 });
  const of = h('input', { type: 'number', min: 1, inputmode: 'numeric', value: 20 });
  const rating = select(1, RATING_CHOICES);
  const save = async (event) => {
    event.preventDefault();
    if (!name.value.trim()) return;
    const total = Math.max(1, whole(of.value));
    await ctx.store.update((d) => d.gaps.push({
      id: newId(), name: name.value.trim(), asked: whole(asked.value, total), of: total,
      rating: Number(rating.value), updatedAt: ctx.now(),
    }));
    ctx.rerender();
  };
  return h('form', { class: 'card', onsubmit: save },
    h('h2', null, 'Add a gap'),
    field('Skill', name),
    h('div', { class: 'grid' }, field('Postings that asked for it', asked), field('Postings you read', of),
      field('How well you know it', rating)),
    h('button', { type: 'submit', class: 'btn primary' }, 'Add gap'));
}

function gapCard(ctx, gap, rank) {
  const decks = ctx.store.data.decks.filter((d) => d.gapId === gap.id);
  return h('li', { class: 'card gap' },
    h('h2', null, h('a', { href: `#/gap/${gap.id}` }, gap.name), rank === 0 && h('span', { class: 'chip good' }, 'Drill next')),
    h('p', null, `${gap.asked} of ${gap.of} postings. You rate it ${gap.rating} of 4. Priority ${score(gap).toFixed(1)}.`),
    decks.length
      ? h('p', { class: 'row' }, decks.map((d) => h('a', { class: 'btn', href: `#/deck/${d.id}` }, `Deck: ${d.name}`)))
      : deckChoices(ctx, gap));
}

export function gapsScreen(ctx) {
  const gaps = byPriority(ctx.store.data.gaps);
  return [
    h('h1', null, 'My Gaps'),
    gaps.length
      ? h('ul', { class: 'gaps' }, gaps.map((g, i) => gapCard(ctx, g, i)))
      : emptyState(ctx, 'No gaps yet', 'Add the first skill below, or look around with sample data.', 'Add a gap',
        () => ctx.win.document.querySelector('form input').focus()),
    addForm(ctx),
  ];
}
