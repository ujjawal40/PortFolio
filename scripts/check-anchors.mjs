// Checks that every internal <a href> in the built site points at a page
// that exists and, when it has a #fragment, at an id on that page.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const BASE = '/PortFolio';

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function routeOf(file) {
  const rel = '/' + relative(DIST, file).split(sep).join('/');
  return rel.replace(/index\.html$/, '').replace(/\.html$/, '/');
}

const pages = new Map();
for (const file of await htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const links = [...html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map((m) => m[1]);
  pages.set(routeOf(file), { ids, links });
}

const problems = [];
for (const [route, { links }] of pages) {
  for (const href of links) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    let [path, hash] = href.split('#');
    if (path === '') path = route;
    else if (path.startsWith(BASE)) path = path.slice(BASE.length) || '/';
    else continue;
    if (!path.endsWith('/')) path += '/';
    const target = pages.get(path);
    if (!target) problems.push(`${route}: ${href} -> no page ${path}`);
    else if (hash && !target.ids.has(hash)) problems.push(`${route}: ${href} -> no #${hash}`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Checked links on ${pages.size} pages: all internal links resolve.`);
