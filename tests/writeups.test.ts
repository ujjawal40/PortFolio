import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';
import { slugify } from '../src/lib/slug';

const dir = join(__dirname, '..', 'src', 'content', 'writeups');
const files = readdirSync(dir).filter((f) => f.endsWith('.mdx'));
const slugs = new Set(projects.map((p) => slugify(p.name)));

describe('write-ups', () => {
  it.each(files)('%s belongs to an existing project', (file) => {
    const project = readFileSync(join(dir, file), 'utf8').match(/^project:\s*(\S+)/m)?.[1];
    expect(project && slugs.has(project)).toBe(true);
  });

  it.each(files)('%s has balanced display-math fences', (file) => {
    const fences = readFileSync(join(dir, file), 'utf8').match(/^\$\$$/gm) ?? [];
    expect(fences.length % 2).toBe(0);
  });
});
