import { describe, expect, it } from 'vitest';
import { openCount } from '../lib/todos';

describe('openCount', () => {
  it('counts todos that are not done', () => {
    expect(openCount([{ id: 1, title: 'a', completed: false }, { id: 2, title: 'b', completed: true }])).toBe(1);
  });

  it('is zero for an empty list', () => {
    expect(openCount([])).toBe(0);
  });

  it('is zero when every todo is done', () => {
    expect(openCount([{ id: 1, title: 'a', completed: true }])).toBe(0);
  });
});
