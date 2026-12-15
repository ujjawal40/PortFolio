import { describe, expect, it } from 'vitest';
import { slugify } from '../src/lib/slug';

describe('slugify', () => {
  it('lower-cases and hyphenates', () => {
    expect(slugify('Quantum Visual')).toBe('quantum-visual');
  });

  it('drops punctuation and trims hyphens', () => {
    expect(slugify('Brain Tumor Segmentation (BraTS 2024)')).toBe(
      'brain-tumor-segmentation-brats-2024',
    );
  });

  it('strips accents', () => {
    expect(slugify('Café Météo')).toBe('cafe-meteo');
  });
});
