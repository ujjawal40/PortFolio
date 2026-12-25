import { describe, expect, it } from 'vitest';
import { convSize, transposedSize, convParams } from '../src/lib/conv';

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

describe('transposedSize', () => {
  it('doubles the size with kernel 4, stride 2, padding 1', () => {
    expect(transposedSize(4, 4, 2, 1)).toBe(8);
  });

  it('takes a 4x4 map to 64x64 in four steps', () => {
    let side = 4;
    for (let i = 0; i < 4; i++) side = transposedSize(side, 4, 2, 1);
    expect(side).toBe(64);
  });
});

describe('convParams', () => {
  it('matches the counts PyTorch reports for the FCN-VGG layers', () => {
    expect(convParams(512, 3, 435)).toBe(290_649_603);
    expect(convParams(8, 3, 3)).toBe(219);
  });
});
