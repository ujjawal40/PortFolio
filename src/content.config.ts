import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Long-form write-ups, one MDX file per project. `project` is the slug of
// the project page the write-up belongs to.
const writeups = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writeups' }),
  schema: z.object({
    project: z.string(),
    basedOn: z.string().optional(),
  }),
});

export const collections = { writeups };
