// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Served from GitHub Pages at https://ujjawal40.github.io/PortFolio/
export default defineConfig({
  site: 'https://ujjawal40.github.io',
  base: '/PortFolio',
  trailingSlash: 'ignore',
  integrations: [sitemap(), mdx()],
  markdown: {
    // $inline$ and $$display$$ math, rendered to HTML at build time.
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
