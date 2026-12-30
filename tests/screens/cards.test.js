import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());

describe('cards', () => {
  it('writes a card, adds another and claims the sample deck', async () => {
    const ctx = await start('card/sample-d-sql', { sample: true });
    click('Save');
    await settle();
    expect(ctx.store.data.cards).toHaveLength(180);
    type(labelled('Front'), 'New `q`');
    type(labelled('Back'), 'New a');
    expect($('.flash code').textContent).toBe('q');
    click('Save and add another');
    await settle();
    expect(ctx.win.location.hash).toBe('#/card/sample-d-sql');
    expect(ctx.store.data.decks[0].sample).toBe(false);
    click('Remove sample data');
    await settle();
    expect(ctx.store.data.cards.map((c) => c.front)).toEqual(['New `q`']);
    expect(ctx.store.data.gaps).toHaveLength(1);
  });
  it('shows code blocks as text', async () => {
    await start('card/sample-d-sql', { sample: true });
    type(labelled('Back'), '```\n<b>x</b>\n```');
    expect($('.flash pre code').textContent).toBe('<b>x</b>');
    expect($('.flash b')).toBeNull();
  });
  it('edits and deletes a card', async () => {
    const ctx = await start('card/sample-d-sql/sample-sql-0', { sample: true });
    type(labelled('Back'), '');
    click('Save');
    await settle();
    expect(ctx.store.data.cards[0].back).toBe('');
    go(ctx, 'card/sample-d-sql/sample-sql-0');
    click('Delete card');
    await settle();
    expect(ctx.store.data.cards).toHaveLength(179);
    go(ctx, 'card/nope');
    expect($('h1').textContent).toBe('That deck is gone');
  });
  it('restores and deletes a deck', async () => {
    const ctx = await start('deck/sample-d-sql', { sample: true });
    await ctx.store.update((d) => { d.cards[0].againTotal = 4; });
    ctx.rerender();
    expect($('main').textContent).toContain('Sticky');
    click('Restore original deck');
    await settle();
    expect(ctx.store.data.cards.filter((c) => c.deckId === 'sample-d-sql')).toHaveLength(15);
    click('Delete this deck');
    await settle();
    expect(ctx.store.data.decks).toHaveLength(29);
    go(ctx, 'deck/nope');
    expect($('h1').textContent).toBe('That deck is gone');
  });
  it('shows an empty deck without a restore button', async () => {
    const ctx = await start('', { sample: true });
    await ctx.store.update((d) => {
      d.decks.push({ id: 'mine', gapId: 'sample-g-sql', name: 'Mine', updatedAt: 1 });
    });
    go(ctx, 'deck/mine');
    expect($('main').textContent).toContain('No cards yet.');
    expect($$('button').map((b) => b.textContent)).not.toContain('Restore original deck');
  });
  it('shows progress and saves the daily limit', async () => {
    const ctx = await start('progress');
    expect($('main').textContent).toContain('Add a gap to see how much you recall.');
    go(ctx, 'settings');
    type(labelled('New cards a day'), '99', 'change');
    await settle();
    expect(ctx.store.data.settings.newPerDay).toBe(30);
    await ctx.store.update((d) => Object.assign(d, ctx.app.sample(Date.now()), { settings: d.settings }));
    go(ctx, 'progress');
    expect($('main').textContent).toContain('You recalled 80% of SQL cards in the last 30 days.');
    expect($$('.forecast li')).toHaveLength(14);
    expect($('.bar').style.width).not.toBe('');
  });
  it('says one card when one is ready', async () => {
    const ctx = await start('', { sample: true });
    await ctx.store.update((d) => { d.cards = d.cards.slice(0, 1); d.settings.newPerDay = 0; });
    ctx.rerender();
    expect($('.count').textContent).toBe('1 card ready');
  });
});
