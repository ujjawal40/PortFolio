import { describe, expect, it } from 'vitest';
import { depthWeight, historyWeight, pinball, reliabilityWeight } from '../src/lib/formulas';

describe('reliability weights', () => {
  it('history weight is 1 at 12 months and flat after 24', () => {
    expect(historyWeight(12)).toBeCloseTo(1);
    expect(historyWeight(36)).toBeCloseTo(historyWeight(24));
  });

  it('depth weight never drops below 0.2', () => {
    expect(depthWeight(0)).toBe(0.2);
    expect(depthWeight(1)).toBeCloseTo(0.231, 3);
  });

  it('combined weight is capped at 1', () => {
    expect(reliabilityWeight(24, 1000)).toBe(1);
    expect(reliabilityWeight(0, 0)).toBe(0);
  });
});

describe('pinball loss', () => {
  it('penalises under- and over-prediction asymmetrically', () => {
    expect(pinball(0.9, 1)).toBeCloseTo(0.9);
    expect(pinball(0.9, -1)).toBeCloseTo(0.1);
  });

  it('is half the absolute error at the median', () => {
    expect(pinball(0.5, -4)).toBe(2);
    expect(pinball(0.5, 4)).toBe(2);
  });
});
