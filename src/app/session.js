import { h, fill, button } from '../core/dom.js';
import { buildSession } from '../rules/queue.js';
import { studyDay } from '../rules/dates.js';
import { RATINGS, rate, when, isSticky } from '../rules/schedule.js';
import { answer, undo } from './review.js';
import { rich } from './rich-view.js';

const TEN_MINUTES = 600000;

export function newSession(ctx) {
  const data = ctx.store.data;
  const { ids, welcome } = buildSession(data, studyDay(ctx.now()), data.settings.newPerDay);
  return { queue: ids, welcome, until: ctx.now() + TEN_MINUTES, shown: false, done: 0, undo: null, over: false };
}

export function sessionScreen(ctx) {
  ctx.session ??= newSession(ctx);
  const s = ctx.session;
  const box = h('div', { class: 'stack session', tabindex: '-1' });
  const current = () => ctx.store.data.cards.find((c) => c.id === s.queue[0]);
  let busy = false;
  const act = async (fn) => {
    if (busy) return;
    busy = true;
    await fn();
    busy = false;
    draw();
  };
  const reveal = () => {
    s.shown = true;
    draw();
    box.focus();
  };
  const give = (rating) => act(() => answer(ctx, current(), rating));
  const undoButton = () => s.undo && button('Undo last rating (U)', () => act(() => undo(ctx)));

  function summary() {
    const more = () => {
      Object.assign(s, { until: ctx.now() + 120000, over: false });
      draw();
    };
    return h('section', { class: 'card hero' },
      h('h2', null, s.queue.length ? 'Time for a break' : 'All done'),
      h('p', null, s.done === 1 ? 'You reviewed 1 card.' : `You reviewed ${s.done} cards.`),
      h('div', { class: 'row' },
        s.queue.length > 0 && button('Two more minutes', more),
        h('a', { class: 'btn primary', href: '#/', onclick: () => { ctx.session = null; } }, 'Done'),
        undoButton()));
  }

  function cardView(card) {
    const grades = RATINGS.map((rating, i) => h('button', { type: 'button', class: `btn grade g${i}`, onclick: () => give(rating) },
      h('strong', null, `${i + 1} ${rating}`), h('span', null, when(rate(card, rating, studyDay(ctx.now())).interval))));
    return [
      h('p', { class: 'hint' }, `${s.queue.length} to go. Space reveals, 1 to 4 rate.`),
      h('article', { class: 'card flash' }, rich(card.front), s.shown && [h('hr'), rich(card.back)]),
      s.shown && isSticky(card) && h('p', { class: 'note warn' }, 'This one keeps slipping. ',
        h('a', { href: `#/card/${card.deckId}/${card.id}` }, 'Rewrite it or split it in two.')),
      s.shown ? h('div', { class: 'grades' }, grades) : button('Reveal', reveal, 'primary big'),
      undoButton(),
    ];
  }

  function draw() {
    const card = current();
    if (!card && s.queue.length) {
      s.queue = s.queue.slice(1);
      return draw();
    }
    return fill(box, s.over || !card ? summary() : cardView(card));
  }

  const keys = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key.toLowerCase() === 'u') act(() => undo(ctx));
    else if (s.over || !current()) return;
    else if (event.key === ' ' && !s.shown && !['BUTTON', 'SELECT', 'A'].includes(event.target.tagName)) {
      event.preventDefault();
      reveal();
    } else if (s.shown && RATINGS[event.key - 1]) give(RATINGS[event.key - 1]);
  };
  ctx.win.addEventListener('keydown', keys);
  ctx.onLeave(() => ctx.win.removeEventListener('keydown', keys));
  draw();
  return [h('h1', null, 'Session'), s.welcome && h('p', { class: 'note' }, 'Welcome back. We will spread these out.'), box];
}
