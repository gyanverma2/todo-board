import { describe, expect, it } from 'vitest';
import { doneCount, openCount } from '../lib/todos';

describe('openCount', () => {
  it('counts todos that are not done', () => {
    expect(openCount([{ id: 1, title: 'a', completed: false }, { id: 2, title: 'b', completed: true }])).toBe(1);
  });

  it('is zero for an empty list', () => {
    expect(openCount([])).toBe(0);
  });
});

describe('doneCount', () => {
  it('counts todos that are done', () => {
    expect(doneCount([{ id: 1, title: 'a', completed: false }, { id: 2, title: 'b', completed: true }])).toBe(1);
  });
});
