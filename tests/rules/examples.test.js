import { describe, it, expect } from 'vitest';
import { fresh, rate, requeue } from '../../src/rules/schedule.js';
import { studyDay, addDays } from '../../src/rules/dates.js';
import { score, byPriority } from '../../src/rules/order.js';

const run = (card, ratings, day = '2027-01-01') =>
  ratings.reduce((list, r) => {
    const from = list.at(-1) ?? { ...card, due: day };
    return [...list, rate(from, r, from.due || day)];
  }, []);

describe('the worked examples', () => {
  it('Good four times gives 1, 3, 8, 20 and ease 2.5; then Again and Good', () => {
    const steps = run(fresh(), ['Good', 'Good', 'Good', 'Good']);
    expect(steps.map((s) => s.interval)).toEqual([1, 3, 8, 20]);
    expect(steps.map((s) => s.ease)).toEqual([2.5, 2.5, 2.5, 2.5]);
    const again = rate(steps[3], 'Again', steps[3].due);
    expect(again).toMatchObject({ interval: 0, reps: 0, ease: 2.3, due: steps[3].due });
    expect(requeue(['a', 'b', 'c', 'd'], 'x')).toEqual(['a', 'b', 'c', 'x', 'd']);
    expect(requeue(['a'], 'x')).toEqual(['a', 'x']);
    expect(rate(again, 'Good', again.due).interval).toBe(1);
  });
  it('Easy twice gives 4 and 2.65, then 14 and 2.80', () => {
    expect(run(fresh(), ['Easy', 'Easy']).map((s) => [s.interval, s.ease])).toEqual([[4, 2.65], [14, 2.8]]);
  });
  it('Hard twice gives 1 and 2.35, then 2 and 2.20', () => {
    expect(run(fresh(), ['Hard', 'Hard']).map((s) => [s.interval, s.ease])).toEqual([[1, 2.35], [2, 2.2]]);
  });
  it('ease stops at 1.3', () => {
    expect(rate({ ...fresh(), ease: 1.35 }, 'Again', '2027-01-01').ease).toBe(1.3);
  });
  it('caps the interval at 180', () => {
    expect(rate({ ...fresh(), interval: 150, reps: 5 }, 'Good', '2027-01-01').interval).toBe(180);
  });
  it('1 am on 6 January still belongs to the 5th, so the card is due on the 6th', () => {
    const day = studyDay(new Date(2027, 0, 6, 1, 0).getTime());
    expect(day).toBe('2027-01-05');
    expect(rate(fresh(), 'Good', day).due).toBe('2027-01-06');
    expect(studyDay(new Date(2027, 0, 6, 4, 0).getTime())).toBe('2027-01-06');
    expect(addDays('2027-12-31', 1)).toBe('2028-01-01');
  });
  it('SQL at 2.1 comes before Docker at 2.0', () => {
    const sql = { name: 'SQL', asked: 14, of: 20, rating: 1 };
    const docker = { name: 'Docker', asked: 10, of: 20, rating: 0 };
    expect([score(sql), score(docker)]).toEqual([2.1, 2]);
    expect(byPriority([docker, sql]).map((g) => g.name)).toEqual(['SQL', 'Docker']);
  });
});
