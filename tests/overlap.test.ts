import { describe, expect, it } from 'vitest';
import { iouFromDice, smoothedDice } from '../src/lib/overlap';

describe('iouFromDice', () => {
  it('agrees with Dice only at 0 and 1', () => {
    expect(iouFromDice(0)).toBe(0);
    expect(iouFromDice(1)).toBe(1);
    expect(iouFromDice(0.5)).toBeCloseTo(1 / 3);
  });
});

describe('smoothedDice', () => {
  it('scores a class missing from both masks as perfect', () => {
    expect(smoothedDice(0, 0, 0)).toBe(1);
  });

  it('gives an all-background prediction about 0.66 on average over three classes', () => {
    // 64x64 slice: 4,014 background pixels, 82 tumor pixels of one class, the other class absent.
    const background = smoothedDice(4014, 4096, 4014);
    const missed = smoothedDice(0, 0, 82);
    const absent = smoothedDice(0, 0, 0);
    expect((background + missed + absent) / 3).toBeCloseTo(0.66, 2);
  });
});
