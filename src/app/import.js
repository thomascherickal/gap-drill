import { h, button, field, fill } from '../core/dom.js';
import { planImport } from '../rules/csv.js';
import { claim, newCard } from './actions.js';

export function importSection(ctx, deck) {
  const preview = h('div', { class: 'stack', 'aria-live': 'polite' });
  const add = async ({ cards, skipped }) => {
    await ctx.store.update((d) => {
      d.cards.push(...cards.map((c) => newCard(ctx.now(), deck.id, c)));
      claim(d, deck.id);
    });
    ctx.toast(`Added ${cards.length}, skipped ${skipped}.`);
    ctx.rerender();
  };
  const read = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const plan = planImport(await file.text(), ctx.store.data.cards.filter((c) => c.deckId === deck.id));
    const waiting = plan.cards.filter((c) => !c.back).length;
    fill(preview,
      h('p', null, `${plan.cards.length} to add, ${plan.skipped} skipped, ${waiting} need an answer.`),
      h('ul', null, plan.cards.slice(0, 5).map((c) => h('li', null, `${c.front} : ${c.back || 'Needs an answer'}`))),
      plan.cards.length > 0 && button('Add these cards', () => add(plan), 'primary'));
  };
  return h('section', { class: 'card' }, h('h2', null, 'Import a CSV'),
    field('CSV file', h('input', { type: 'file', accept: '.csv,text/csv', onchange: read }), 'Columns: front, back, tags.'),
    preview);
}
