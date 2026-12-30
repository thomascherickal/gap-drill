import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, byText, click, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());

const press = (ctx, key, target = ctx.win, extra = {}) => {
  const event = new KeyboardEvent('keydown', { key, cancelable: true, bubbles: true, ...extra });
  Object.defineProperty(event, 'target', { value: target === ctx.win ? document.body : target });
  ctx.win.dispatchEvent(event);
};
const grade = (name) => $$('.grade').find((b) => b.textContent.includes(name)).click();
const toGo = () => Number($('.session .hint').textContent.split(' ')[0]);
async function begin() {
  const ctx = await start('', { sample: true });
  click('Start');
  go(ctx, 'session');
  return ctx;
}

describe('a session', () => {
  it('reveals, rates and undoes by button and key', async () => {
    const ctx = await begin();
    const total = toGo();
    press(ctx, 'u');
    await settle();
    press(ctx, '3');
    press(ctx, ' ', ctx.win, { ctrlKey: true });
    press(ctx, ' ', byText('Reveal'));
    expect($('.grade')).toBeNull();
    press(ctx, ' ');
    expect($$('.grade')).toHaveLength(4);
    press(ctx, ' ');
    press(ctx, '9');
    press(ctx, '3');
    press(ctx, '3');
    await settle();
    expect(toGo()).toBe(total - 1);
    expect(ctx.store.data.reviews.filter((r) => r.day === '2027-01-15')).toHaveLength(1);
    press(ctx, 'U');
    await settle();
    expect(toGo()).toBe(total);
    expect(ctx.store.data.reviews.filter((r) => r.day === '2027-01-15')).toHaveLength(0);
    click('Reveal');
    grade('Again');
    await settle();
    expect(toGo()).toBe(total);
    click('Undo last rating (U)');
    await settle();
    ctx.rerender();
    expect(toGo()).toBe(total);
  });
  it('ignores undo while a rating is still saving', async () => {
    const ctx = await begin();
    const total = toGo();
    click('Reveal');
    press(ctx, '4');
    press(ctx, 'u');
    await settle();
    expect(toGo()).toBe(total - 1);
  });
  it('stops after ten minutes, offers two more, and ends', async () => {
    const ctx = await begin();
    const total = toGo();
    vi.setSystemTime(new Date(2027, 0, 15, 10, 11));
    click('Reveal');
    grade('Good');
    await settle();
    expect($('.session h2').textContent).toBe('Time for a break');
    expect($('.session').textContent).toContain('You reviewed 1 card.');
    press(ctx, '3');
    click('Two more minutes');
    expect(toGo()).toBe(total - 1);
    while ($('.session .hint')) {
      click('Reveal');
      grade('Easy');
      await settle();
    }
    expect($('.session h2').textContent).toBe('All done');
    expect($('.session').textContent).toContain(`You reviewed ${total} cards.`);
    byText('Done', 'a').click();
    expect(ctx.session).toBeNull();
    go(ctx, '');
    expect($('main').textContent).toContain('You are done for today.');
  });
  it('skips deleted cards, warns on sticky ones and welcomes you back', async () => {
    const ctx = await start('', { sample: true });
    await ctx.store.update((d) => {
      d.cards.forEach((c) => { c.againTotal = 4; });
      d.reviews.forEach((r) => { r.day = '2027-01-01'; });
    });
    go(ctx, 'session');
    expect($('main').textContent).toContain('Welcome back. We will spread these out.');
    ctx.session.queue = ['gone', ...ctx.session.queue];
    ctx.rerender();
    click('Reveal');
    expect($('.note.warn').textContent).toContain('keeps slipping');
    go(ctx, '');
  });
});
