import { describe, expect, it } from 'vitest';
import { experience } from '../src/data/experience';
import { education } from '../src/data/education';
import { interests } from '../src/data/interests';
import { profile } from '../src/data/profile';

describe('profile data', () => {
  it('links use https', () => {
    for (const l of profile.links) expect(l.href).toMatch(/^https:\/\//);
  });

  it('roles have a title and organisation', () => {
    for (const r of experience) {
      expect(r.title.trim()).not.toBe('');
      expect(r.org.trim()).not.toBe('');
    }
  });

  it('degrees have a name, school and dates', () => {
    for (const d of education) {
      expect(d.degree.trim()).not.toBe('');
      expect(d.school.trim()).not.toBe('');
      expect(d.dates.trim()).not.toBe('');
    }
  });

  it('interests are not repeated', () => {
    const names = interests.map((i) => i.name.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });
});
