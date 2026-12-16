import { describe, expect, it } from 'vitest';
import { linearScale, linspace, niceTicks } from '../src/lib/chart';

describe('linearScale', () => {
  it('maps domain ends to range ends, including inverted ranges', () => {
    const y = linearScale([0, 100], [200, 0]);
    expect(y(0)).toBe(200);
    expect(y(100)).toBe(0);
    expect(y(25)).toBe(150);
  });
});

describe('niceTicks', () => {
  it('uses round steps', () => {
    expect(niceTicks(0, 90, 5)).toEqual([0, 20, 40, 60, 80]);
    expect(niceTicks(0, 1, 4)).toEqual([0, 0.25, 0.5, 0.75, 1]);
  });

  it('handles an empty range', () => {
    expect(niceTicks(3, 3)).toEqual([3]);
  });
});

describe('linspace', () => {
  it('includes both ends', () => {
    expect(linspace(0, 1, 5)).toEqual([0, 0.25, 0.5, 0.75, 1]);
  });
});
