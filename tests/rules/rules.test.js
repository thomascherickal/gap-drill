import { describe, it, expect } from 'vitest';
import { buildSession } from '../../src/rules/queue.js';
import { mix, score, byPriority } from '../../src/rules/order.js';
import { isSticky, when, rate, fresh } from '../../src/rules/schedule.js';
import { STARTERS } from '../../src/decks/index.js';

const card = (id, extra) => ({ id, deckId: 'd', back: 'b', due: '', ...extra });
const data = (cards, reviews = []) => ({ cards, reviews, decks: [{ id: 'd', gapId: 'g' }], gaps: [{ id: 'g', asked: 1, of: 2, rating: 0 }] });
const many = (n, due) => Array.from({ length: n }, (_, i) => card(`${due}-${i}`, { due }));

describe('the session', () => {
  it('puts the most overdue first, then new cards, and skips unanswered ones', () => {
    const cards = [card('new'), card('empty', { back: ' ' }), card('today', { due: '2027-01-10' }),
      card('old', { due: '2027-01-08' }), card('older', { due: '2027-01-07' }), card('later', { due: '2027-01-11' }),
      card('orphan', { deckId: 'gone' })];
    expect(buildSession(data(cards), '2027-01-10', 10).ids).toEqual(['older', 'old', 'today', 'new', 'orphan']);
  });
  it('limits new cards, counting those already met today', () => {
    const cards = [card('a'), card('b'), card('c')];
    expect(buildSession(data(cards), '2027-01-10', 2).ids).toHaveLength(2);
    expect(buildSession(data(cards, [{ day: '2027-01-10', introduced: true }]), '2027-01-10', 2).ids).toHaveLength(1);
    expect(buildSession(data(cards), '2027-01-10', 0).ids).toEqual([]);
  });
  it('caps the overdue pile at 60 a day and welcomes you back', () => {
    const big = buildSession(data([...many(70, '2027-01-01'), ...many(2, '2027-01-10')]), '2027-01-10', 0);
    expect(big.ids).toHaveLength(62);
    expect(big.welcome).toBe(true);
    const done = [{ day: '2027-01-10', overdue: true }];
    expect(buildSession(data(many(70, '2027-01-01'), done), '2027-01-10', 0).ids).toHaveLength(59);
  });
  it('welcomes after a break of three days, not after a normal night', () => {
    const at = (day) => buildSession(data(many(1, '2027-01-02'), [{ day }]), '2027-01-10', 0).welcome;
    expect(at('2027-01-07')).toBe(true);
    expect(at('2027-01-08')).toBe(false);
  });
  it('gives a bigger gap more turns and keeps every card', () => {
    const cards = ['a', 'a', 'a', 'b', 'b', 'b'].map((deckId, i) => ({ deckId, id: i }));
    const order = mix(cards, (d) => (d === 'a' ? 2 : 1)).map((c) => c.deckId);
    expect(order).toEqual(['a', 'b', 'a', 'a', 'b', 'b']);
  });
  it('scores a gap with no postings as zero and breaks ties by name', () => {
    expect(score({ asked: 1, of: 0, rating: 0 })).toBe(0);
    const g = (name) => ({ name, asked: 1, of: 1, rating: 2 });
    expect(byPriority([g('b'), g('a')])[0].name).toBe('a');
  });
  it('marks a card sticky after four Again ratings and words the buttons', () => {
    let c = fresh();
    for (let i = 0; i < 4; i += 1) {
      expect(isSticky(c)).toBe(false);
      c = rate(c, 'Again', '2027-01-01');
    }
    expect(isSticky(c)).toBe(true);
    expect([0, 1, 3].map(when)).toEqual(['again today', 'tomorrow', 'in 3 days']);
  });
  it('rounds half up and never lets Hard shrink', () => {
    expect(rate({ ...fresh(), interval: 3, reps: 2 }, 'Good', '2027-01-01').interval).toBe(8);
    expect(rate({ ...fresh(), interval: 10, reps: 2 }, 'Hard', '2027-01-01').interval).toBe(12);
  });
  it('ships eight decks of fifteen short, answered cards', () => {
    const decks = Object.values(STARTERS);
    expect(decks).toHaveLength(8);
    for (const deck of decks) {
      expect(new Set(deck.map(([f]) => f)).size).toBe(15);
      for (const [, back] of deck) expect(back.split(/\s+/).length).toBeLessThanOrEqual(50);
    }
  });
});
