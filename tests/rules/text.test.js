import { describe, it, expect } from 'vitest';
import { parseCsv, planImport } from '../../src/rules/csv.js';
import { tokens } from '../../src/rules/rich.js';
import { forecast, recall, recallLine, daysPractised } from '../../src/rules/progress.js';
import { restoreDeck } from '../../src/rules/restore.js';

describe('CSV', () => {
  it('reads quoted commas, quotes, line breaks, Windows endings and a BOM', () => {
    expect(parseCsv('\uFEFFa,"b, c","say ""hi""\r\ntwice"\r\n\r\n,x\n')).toEqual([['a', 'b, c', 'say "hi"\ntwice'], ['', 'x']]);
    expect(parseCsv('a,b,')).toEqual([['a', 'b', '']]);
    expect(parseCsv('5" pipe,x')).toEqual([['5" pipe', 'x']]);
  });
  it('skips duplicates and empty fronts, keeps empty backs, drops the header', () => {
    const plan = planImport('front,back,tags\nq,a,t\nq,a\nold,o\n,x\nneeds\n', [{ front: 'old', back: 'o' }]);
    expect(plan.cards).toEqual([{ front: 'q', back: 'a', tags: 't' }, { front: 'needs', back: '', tags: '' }]);
    expect(plan.skipped).toBe(3);
    expect(planImport('', []).cards).toEqual([]);
  });
});

describe('text, progress and restore', () => {
  it('splits code from text', () => {
    expect(tokens('a `b` c ```py\nx = 1\n``` d')).toEqual([
      { type: 'text', text: 'a ' }, { type: 'code', text: 'b' }, { type: 'text', text: ' c ' },
      { type: 'block', text: 'x = 1' }, { type: 'text', text: ' d' },
    ]);
  });
  it('forecasts 14 days with overdue counted today', () => {
    const days = forecast([{ due: '2027-01-01', back: 'b' }, { due: '2027-01-12', back: 'b' },
      { due: '2027-02-01', back: 'b' }, { due: '', back: 'b' }, { due: '2027-01-10', back: '' }], '2027-01-10');
    expect(days).toHaveLength(14);
    expect([days[0].count, days[2].count, days.reduce((n, d) => n + d.count, 0)]).toEqual([1, 1, 2]);
  });
  it('counts recall over 30 days and says it honestly', () => {
    const r = (day, rating, gapId = 'g') => ({ day, rating, gapId });
    const reviews = [r('2027-01-30', 'Good'), r('2027-01-30', 'Easy'), r('2027-01-29', 'Hard'), r('2027-01-01', 'Again'),
      r('2026-12-31', 'Again'), r('2027-01-30', 'Again', 'other'), r('2027-01-02', 'Good'), r('2027-01-02', 'Good')];
    expect(recall(reviews, 'g', '2027-01-30')).toBe(67);
    expect(recall(reviews, 'none', '2027-01-30')).toBeNull();
    expect(recallLine('SQL', 80)).toBe('You recalled 80% of SQL cards in the last 30 days.');
    expect(recallLine('SQL', null)).toBe('No SQL cards rated in the last 30 days.');
    expect(daysPractised(reviews)).toBe(5);
  });
  it('restores a deck keeping progress on unchanged cards', () => {
    const originals = [['a', '1'], ['b', '2'], ['c', '3']];
    const current = [{ id: 'x', origin: 1, front: 'a', back: '1', reps: 3 }, { id: 'y', origin: 2, front: 'b', back: 'edited', reps: 3 }, { id: 'mine', front: 'm' }];
    const out = restoreDeck(current, originals, () => ({ id: 'new' }));
    expect(out.map((c) => [c.id, c.front, c.back, c.reps])).toEqual([['x', 'a', '1', 3], ['y', 'b', '2', 0], ['new', 'c', '3', 0], ['mine', 'm', undefined, undefined]]);
  });
});
