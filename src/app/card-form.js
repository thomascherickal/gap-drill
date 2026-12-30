import { h, button, field, fill } from '../core/dom.js';
import { rich } from './rich-view.js';
import { claim, newCard, remove } from './actions.js';

export function cardScreen(ctx, [deckId, cardId]) {
  const data = ctx.store.data;
  if (!data.decks.some((d) => d.id === deckId)) return [h('h1', null, 'That deck is gone'), h('a', { href: '#/gaps' }, 'Back')];
  const card = data.cards.find((c) => c.id === cardId);
  const preview = h('div', { class: 'card flash' });
  const draw = () => fill(preview, rich(front.value || 'Front'), h('hr'), rich(back.value || 'Needs an answer'));
  const area = (value) => h('textarea', { rows: 4, value: value ?? '', oninput: () => draw() });
  const front = area(card?.front);
  const back = area(card?.back);
  const tags = h('input', { value: card?.tags ?? '' });
  const save = async (again) => {
    if (!front.value.trim()) {
      ctx.toast('Write the front first.');
      return front.focus();
    }
    const fields = { front: front.value.trim(), back: back.value.trim(), tags: tags.value.trim(), updatedAt: ctx.now(), sample: false };
    await ctx.store.update((d) => {
      const found = d.cards.find((c) => c.id === cardId);
      if (found) Object.assign(found, fields);
      else d.cards.push(newCard(ctx.now(), deckId, fields));
      claim(d, deckId);
    });
    ctx.toast('Card saved.');
    ctx.go(again ? `card/${deckId}` : `deck/${deckId}`);
    return undefined;
  };
  const drop = async () => {
    await remove(ctx, 'Card deleted.', (kind, r) => r.id === cardId);
    ctx.go(`deck/${deckId}`);
  };
  draw();
  return [
    h('h1', null, card ? 'Edit card' : 'New card'),
    h('section', { class: 'card' }, field('Front', front), field('Back', back, 'Keep it short. Use `backticks` for code.'), field('Tags', tags),
      h('div', { class: 'row' }, button('Save', () => save(false), 'primary'),
        !card && button('Save and add another', () => save(true)),
        card && button('Delete card', drop, 'danger'))),
    h('h2', null, 'Preview'), preview,
  ];
}
