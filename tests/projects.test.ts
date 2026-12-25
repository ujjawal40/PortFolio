import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';
import { slugify } from '../src/lib/slug';

describe('projects data', () => {
  it('uses owner/name repo paths', () => {
    for (const p of projects) expect(p.repo).toMatch(/^[\w.-]+\/[\w.-]+$/);
  });

  it('has no duplicate repos', () => {
    const repos = projects.map((p) => p.repo);
    expect(new Set(repos).size).toBe(repos.length);
  });

  it('has unique page slugs', () => {
    const slugs = projects.map((p) => slugify(p.name));
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('only links https demos', () => {
    for (const p of projects) if (p.demo) expect(p.demo).toMatch(/^https:\/\//);
  });
});

describe('project covers', () => {
  it('gives every project its own artwork', () => {
    const covers = projects.map((p) => p.cover);
    expect(new Set(covers).size).toBe(covers.length);
  });
});
