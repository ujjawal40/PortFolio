import { describe, expect, it } from 'vitest';
import { initials } from '../src/lib/initials';

describe('initials', () => {
  it('takes the first letter of the first two words', () => {
    expect(initials('Ujjawal Dwivedi')).toBe('UD');
  });

  it('ignores extra whitespace', () => {
    expect(initials('  ada   lovelace ')).toBe('AL');
  });

  it('caps at two letters', () => {
    expect(initials('Mary Ann Evans')).toBe('MA');
  });

  it('handles a single name', () => {
    expect(initials('Plato')).toBe('P');
  });
});
