import { h, button, field, select } from '../core/dom.js';
import { STARTERS } from '../decks/index.js';
import { addDeck } from './actions.js';

/** Three ways to give a gap its deck. */
export function deckChoices(ctx, gap) {
  const starter = select('', [['', 'Choose a starter deck'], ...Object.keys(STARTERS)], {
    onchange: async (e) => {
      if (!e.target.value) return;
      ctx.go(`deck/${await addDeck(ctx, gap, e.target.value)}`);
    },
  });
  return h('div', { class: 'stack' },
    h('div', { class: 'row' },
      button('Make a deck', async () => ctx.go(`card/${await addDeck(ctx, gap)}`), 'primary'),
      button('Import a CSV', async () => ctx.go(`deck/${await addDeck(ctx, gap)}`))),
    field('Or start from 15 ready cards', starter));
}
