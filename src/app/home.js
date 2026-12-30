import { h, button } from '../core/dom.js';
import { emptyState } from '../ui/empty.js';
import { buildSession } from '../rules/queue.js';
import { studyDay } from '../rules/dates.js';
import { byPriority } from '../rules/order.js';
import { newSession } from './session.js';

export function homeScreen(ctx) {
  const data = ctx.store.data;
  if (!data.gaps.length) {
    return [h('h1', null, 'Drill'), emptyState(ctx, 'Start with one gap',
      'Name a skill the postings keep asking for, give it a deck, and drill for ten minutes.', 'Add a gap', () => ctx.go('gaps'))];
  }
  const { ids, welcome } = buildSession(data, studyDay(ctx.now()), data.settings.newPerDay);
  const next = byPriority(data.gaps)[0];
  const start = () => {
    ctx.session = newSession(ctx);
    ctx.go('session');
  };
  return [
    h('h1', null, 'Drill'),
    welcome && h('p', { class: 'note' }, 'Welcome back. We will spread these out.'),
    h('section', { class: 'card hero' },
      h('p', { class: 'count' }, h('strong', null, String(ids.length)), ids.length === 1 ? ' card ready' : ' cards ready'),
      ids.length
        ? button('Start', start, 'primary big start')
        : h('p', null, 'You are done for today. Add cards in ', h('a', { href: '#/gaps' }, 'My Gaps'), ' if you want more.'),
      h('p', { class: 'hint' }, 'Stops at ten minutes.')),
    h('p', null, 'Drill next: ', h('a', { href: `#/gap/${next.id}` }, next.name), ` (${next.asked} of ${next.of} postings, you rate it ${next.rating} of 4).`),
  ];
}
