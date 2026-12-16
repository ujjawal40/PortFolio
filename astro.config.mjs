// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// Served from GitHub Pages at https://ujjawal40.github.io/PortFolio/
export default defineConfig({
  site: 'https://ujjawal40.github.io',
  base: '/PortFolio',
  trailingSlash: 'ignore',
  integrations: [sitemap(), mdx()],
});
