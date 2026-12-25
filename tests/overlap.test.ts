import { describe, expect, it } from 'vitest';
import { iouFromDice } from '../src/lib/overlap';

describe('iouFromDice', () => {
  it('agrees with Dice only at 0 and 1', () => {
    expect(iouFromDice(0)).toBe(0);
    expect(iouFromDice(1)).toBe(1);
    expect(iouFromDice(0.5)).toBeCloseTo(1 / 3);
  });
});
