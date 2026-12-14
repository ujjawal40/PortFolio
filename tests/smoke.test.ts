import { describe, expect, it } from 'vitest';
import { profile } from '../src/data/profile';

describe('profile', () => {
  it('has a name and headline', () => {
    expect(profile.name.length).toBeGreaterThan(0);
    expect(profile.headline.length).toBeGreaterThan(0);
  });
});
