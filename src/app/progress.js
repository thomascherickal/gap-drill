import { h } from '../core/dom.js';
import { studyDay } from '../rules/dates.js';
import { byPriority } from '../rules/order.js';
import { forecast, recall, recallLine, daysPractised } from '../rules/progress.js';

export function progressScreen(ctx) {
  const { cards, gaps, reviews } = ctx.store.data;
  const today = studyDay(ctx.now());
  const days = forecast(cards, today);
  const most = Math.max(1, ...days.map((d) => d.count));
  const rows = days.map(({ day, count }, i) => {
    const bar = h('span', { class: 'bar' });
    bar.style.width = `${(count / most) * 100}%`;
    return h('li', null, h('span', null, i ? day.slice(5) : 'Today'), h('span', { class: 'track' }, bar), h('strong', null, String(count)));
  });
  return [
    h('h1', null, 'Progress'),
    h('section', { class: 'card' }, h('h2', null, 'Days practised'), h('p', { class: 'count' }, h('strong', null, String(daysPractised(reviews))))),
    h('section', { class: 'card' }, h('h2', null, 'Recall by gap'),
      gaps.length
        ? byPriority(gaps).map((g) => h('p', null, recallLine(g.name, recall(reviews, g.id, today))))
        : h('p', null, 'Add a gap to see how much you recall.')),
    h('section', { class: 'card' }, h('h2', null, 'Due in the next 14 days'), h('ol', { class: 'forecast' }, rows)),
  ];
}
