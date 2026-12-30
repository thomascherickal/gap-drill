import { h, field } from '../core/dom.js';
import { whole } from './gaps.js';

export function settingsScreen(ctx) {
  const input = h('input', {
    type: 'number', min: 0, max: 30, inputmode: 'numeric', value: ctx.store.data.settings.newPerDay,
    onchange: async (e) => {
      e.target.value = whole(e.target.value, 30);
      await ctx.store.update((d) => { d.settings.newPerDay = Number(e.target.value); });
      ctx.announce('Saved.');
    },
  });
  return [
    h('h1', null, 'Settings'),
    h('section', { class: 'card' }, field('New cards a day', input, 'From 0 to 30.')),
    h('p', null, h('a', { href: '#/data' }, 'Export, import or delete your data')),
  ];
}
