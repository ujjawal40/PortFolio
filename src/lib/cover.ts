// Geometry for the cover artwork. Everything is computed, so the pictures are
// the same on every build.

export const COVER_W = 960;
export const COVER_H = 540;

/** SVG path through y = f(x), sampled at `steps` equal intervals. */
export function curve(f: (x: number) => number, x0: number, x1: number, steps = 120): string {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / steps;
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${f(x).toFixed(1)}`;
  }).join(' ');
}

export interface Cell {
  x: number;
  y: number;
  /** Cell centre, from -1 to 1 across the grid in both directions. */
  u: number;
  v: number;
}

/** A cols x rows grid of square cells, centred on the cover. */
export function cells(cols: number, rows: number, size: number): Cell[] {
  const left = (COVER_W - cols * size) / 2;
  const top = (COVER_H - rows * size) / 2;
  return Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    return {
      x: left + c * size,
      y: top + r * size,
      u: (2 * c + 1) / cols - 1,
      v: (2 * r + 1) / rows - 1,
    };
  });
}
