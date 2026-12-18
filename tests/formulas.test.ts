import { describe, expect, it } from 'vitest';
import {
  depthWeight,
  expectedValue,
  historyWeight,
  pinball,
  reliabilityWeight,
  sigmoidAdjustment,
} from '../src/lib/formulas';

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

describe('bid expected value', () => {
  it('prefers a likely modest win over an unlikely big one', () => {
    expect(expectedValue(0.6, 100)).toBeGreaterThan(expectedValue(0.2, 200));
  });
});

describe('sigmoid adjustment', () => {
  it('is exactly 1 at parity and decreases with the fee ratio', () => {
    expect(sigmoidAdjustment(1)).toBe(1);
    expect(sigmoidAdjustment(0.8)).toBeGreaterThan(1);
    expect(sigmoidAdjustment(1.2)).toBeLessThan(1);
  });

  it('is bounded by 0 and 2', () => {
    expect(sigmoidAdjustment(-10)).toBeLessThanOrEqual(2);
    expect(sigmoidAdjustment(10)).toBeGreaterThanOrEqual(0);
  });
});
