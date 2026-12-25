import { describe, expect, it } from 'vitest';
import { cells, COVER_H, COVER_W, curve } from '../src/lib/cover';

describe('curve', () => {
  it('starts and ends on the function', () => {
    const d = curve((x) => 2 * x, 0, 10, 5);
    expect(d.startsWith('M0.0,0.0')).toBe(true);
    expect(d.endsWith('L10.0,20.0')).toBe(true);
  });
});

describe('cells', () => {
  it('centres the grid on the cover', () => {
    const grid = cells(4, 2, 100);
    const last = grid[grid.length - 1];
    expect(grid).toHaveLength(8);
    expect(grid[0].x + last.x + 100).toBe(COVER_W);
    expect(grid[0].y + last.y + 100).toBe(COVER_H);
    expect(grid[0].u).toBeCloseTo(-last.u);
  });
});
