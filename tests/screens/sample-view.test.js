import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, $, $$, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

const group = (name) => $$('.sample-group').find((g) => g.querySelector('h3').textContent.startsWith(name));
const texts = (card) => [...card.querySelectorAll('h4, p')].map((p) => p.textContent);

describe('the Sample Data tab', () => {
  it('shows gaps by how well you know them, decks by kind, cards by deck and ratings by gap, then adds them all', async () => {
    const ctx = await start('sample-data');
    expect($$('main h2').map((h) => h.textContent)).toEqual(['Gaps (30)', 'Decks (30)', 'Cards (180)', 'Ratings (50)']);
    expect($$('.sample-card')).toHaveLength(290);
    expect($$('.sample-section')[0].querySelectorAll('h3').length).toBe(4);
    expect(texts(group('Know it 1 of 4').querySelector('.sample-card'))).toEqual(['SQL', 'Asked for in 14 of 20 postings', '6 cards ready to drill']);
    expect(group('Hand-written decks (22)')).toBeDefined();
    expect(texts(group('Starter decks (8)').querySelector('.sample-card'))).toEqual(['SQL', 'For the gap: SQL', '6 cards']);
    const firstCards = $$('.sample-section')[2].querySelector('.sample-group');
    expect(firstCards.querySelector('h3').textContent).toBe('Apache Spark (4)');
    const react = texts(group('React (4)').querySelector('.sample-card'));
    expect(react[0]).toBe('When does a React component re-render?');
    expect(react[2]).toMatch(/^Due \d+ \w{3} 2027$/);
    expect($$('.sample-card p').some((p) => p.textContent === 'New: not drilled yet')).toBe(true);
    const ratings = $$('.sample-section')[3].querySelectorAll('.sample-card p');
    expect(ratings[0].textContent).toMatch(/^Rated (Again|Hard|Good|Easy) on \d+ \w{3} 20\d\d$/);
    $('#sample-add-all').click();
    await settle();
    expect(ctx.store.data.cards).toHaveLength(180);
    expect(ctx.store.data.reviews).toHaveLength(50);
  });
});
