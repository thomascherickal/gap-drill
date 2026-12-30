import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, byText, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const submit = () => $('form').dispatchEvent(new Event('submit', { cancelable: true }));

describe('gaps and decks', () => {
  it('adds a gap and gives it a starter deck', async () => {
    const ctx = await start();
    click('Add a gap');
    go(ctx, 'gaps');
    click('Add a gap');
    expect(document.activeElement).toBe($('form input'));
    submit();
    type(labelled('Skill'), 'Git');
    type(labelled('Postings you read'), '0');
    submit();
    await settle();
    expect(ctx.store.data.gaps[0]).toMatchObject({ name: 'Git', asked: 1, of: 1 });
    const pick = labelled('Or start from');
    type(pick, '', 'change');
    type(pick, 'Git', 'change');
    await settle();
    expect(ctx.store.data.cards).toHaveLength(15);
    expect(ctx.win.location.hash).toContain('deck/');
  });
  it('makes an empty deck for a gap', async () => {
    const ctx = await start('gaps');
    await ctx.store.update((d) => d.gaps.push({ id: 'g', name: 'Rust', asked: 2, of: 20, rating: 1, updatedAt: 1 }));
    ctx.rerender();
    click('Make a deck');
    await settle();
    expect(ctx.win.location.hash).toContain('card/');
    expect(ctx.store.data.decks[0].name).toBe('Rust');
  });
  it('edits and deletes a gap', async () => {
    const ctx = await start('gap/sample-g-sql', { sample: true });
    type(labelled('Skill'), '  ', 'change');
    await settle();
    expect(ctx.store.data.gaps[0].name).toBe('SQL');
    type(labelled('Skill'), 'SQL joins', 'change');
    await settle();
    expect(ctx.store.data.gaps[0]).toMatchObject({ name: 'SQL joins', sample: false });
    click('Delete this gap');
    await settle();
    expect(ctx.store.data.gaps).toHaveLength(29);
    expect(ctx.store.data.cards).toHaveLength(174);
    $$('.toast button')[0].click();
    await settle();
    expect(ctx.store.data.cards).toHaveLength(180);
    go(ctx, 'gap/nope');
    expect($('h1').textContent).toBe('That gap is gone');
  });
  it('imports into a new deck from a gap', async () => {
    const ctx = await start('gaps');
    await ctx.store.update((d) => d.gaps.push({ id: 'g', name: 'Rust', asked: 2, of: 20, rating: 1, updatedAt: 1 }));
    ctx.rerender();
    click('Import a CSV');
    await settle();
    go(ctx, ctx.win.location.hash.slice(2));
    const input = $('input[type=file]');
    const pick = async (files) => {
      Object.defineProperty(input, 'files', { value: files, configurable: true });
      input.dispatchEvent(new Event('change'));
      await settle();
    };
    await pick([]);
    await pick([{ text: async () => 'front,back\nWhat is Rust?,A language\nBorrowing?,\n' }]);
    expect($('main').textContent).toContain('2 to add, 0 skipped, 1 need an answer.');
    expect($('main').textContent).toContain('Borrowing? : Needs an answer');
    click('Add these cards');
    await settle();
    expect(ctx.store.data.cards).toHaveLength(2);
    expect($('main').textContent).toContain('Needs an answer');
    go(ctx, ctx.win.location.hash.slice(2));
    const again = $('input[type=file]');
    Object.defineProperty(again, 'files', { value: [{ text: async () => 'Borrowing?,\n' }] });
    again.dispatchEvent(new Event('change'));
    await settle();
    expect($('main').textContent).toContain('0 to add, 1 skipped');
    expect(byText('Add these cards')).toBeUndefined();
  });
});
