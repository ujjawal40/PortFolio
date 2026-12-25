// Renders the logo to the icon files in public/. Run: npm run icons
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { MARK_SIZE, markShapes } from '../src/lib/logo.ts';

const colors = { bowl: '#141413', half: '#235c57', point: '#d1605a' };
const mark = markShapes(colors);
const out = (name) => new URL(`../public/${name}`, import.meta.url).pathname;

/** The mark centred on an ivory square; `pad` is the margin as a share of the side. */
function tile(pad, radius = 0) {
  const scale = 1 - 2 * pad;
  const offset = MARK_SIZE * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_SIZE} ${MARK_SIZE}"><rect width="${MARK_SIZE}" height="${MARK_SIZE}" rx="${radius}" fill="#faf9f5"/><g transform="translate(${offset} ${offset}) scale(${scale})">${mark}</g></svg>`;
}

writeFileSync(out('favicon.svg'), tile(0.06, 12) + '\n');

const png = (svg, size, name) =>
  sharp(Buffer.from(svg), { density: (72 * size) / MARK_SIZE })
    .resize(size, size)
    .png()
    .toFile(out(name));

await png(tile(0.16), 180, 'apple-touch-icon.png');

await png(tile(0.16), 192, 'icon-192.png');
await png(tile(0.16), 512, 'icon-512.png');

// Link preview, 1200 x 630: the mark on moss. No text, so it needs no fonts.
const preview = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#7b8c60"/><rect x="385" y="100" width="430" height="430" rx="8" fill="#faf9f5"/><g transform="translate(440 155) scale(5)">${mark}</g></svg>`;
await sharp(Buffer.from(preview)).png().toFile(out('social.png'));
