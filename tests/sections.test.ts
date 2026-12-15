import { describe, expect, it } from 'vitest';
import { visibleSections } from '../src/lib/sections';

describe('visibleSections', () => {
  it('drops empty sections and keeps order', () => {
    expect(
      visibleSections([
        { id: 'a', label: 'A', count: 2 },
        { id: 'b', label: 'B', count: 0 },
        { id: 'c', label: 'C', count: 1 },
      ]),
    ).toEqual([
      { id: 'a', label: 'A' },
      { id: 'c', label: 'C' },
    ]);
  });

  it('returns an empty list when nothing has content', () => {
    expect(visibleSections([{ id: 'a', label: 'A', count: 0 }])).toEqual([]);
  });
});
