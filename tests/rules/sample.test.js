import { describe, it, expect } from 'vitest';
import { app } from '../../src/app/app.js';
import { clean } from '../../src/core/validate.js';

const data = app.sample(new Date(2027, 0, 15, 10).getTime());
const all = Object.values(data).flat();

describe('sample data', () => {
  it('has ten times the first sample: 30 gaps, 30 decks, 180 cards and 50 ratings', () => {
    expect(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length]))).toEqual({ gaps: 30, decks: 30, cards: 180, reviews: 50 });
  });
  it('spreads over many skills, each with its own deck of cards', () => {
    expect(new Set(data.gaps.map((g) => g.name)).size).toBe(30);
    for (const deck of data.decks) expect(data.cards.filter((c) => c.deckId === deck.id).length).toBeGreaterThanOrEqual(3);
    expect(new Set(data.reviews.map((r) => r.gapId)).size).toBeGreaterThanOrEqual(6);
    expect(data.cards.every((c) => c.front.trim() && c.back.trim())).toBe(true);
  });
  it('uses unique sample ids and marks every record as sample', () => {
    expect(new Set(all.map((r) => r.id)).size).toBe(all.length);
    expect(all.every((r) => r.id.startsWith('sample-') && r.sample === true)).toBe(true);
  });
  it('is valid against the schema and links every record to one that exists', () => {
    for (const [name, list] of Object.entries(data)) for (const r of list) expect(() => clean(r, app.collections[name])).not.toThrow();
    const ids = new Set(all.map((r) => r.id));
    expect(data.decks.every((d) => ids.has(d.gapId))).toBe(true);
    expect(data.cards.every((c) => ids.has(c.deckId))).toBe(true);
    expect(data.reviews.every((r) => ids.has(r.cardId) && ids.has(r.gapId))).toBe(true);
  });
});
