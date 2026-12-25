import { describe, expect, it } from 'vitest';
import { convSize } from '../src/lib/conv';

describe('convSize', () => {
  it('keeps the size for a padded 3x3 convolution', () => {
    expect(convSize(128, 3, 1, 1)).toBe(128);
  });

  it('shrinks 128 to 4 through the five VGG16 pooling layers', () => {
    let side = 128;
    for (let i = 0; i < 5; i++) side = convSize(side, 2, 2);
    expect(side).toBe(4);
  });
});
