// The mark: a U holding a D turned on its side, with a point coming to rest
// above it. It is also a loss curve and its minimum.

export interface MarkColors {
  bowl: string;
  half: string;
  point: string;
}

export const MARK_SIZE = 64;

/** SVG shapes of the mark on a 64 x 64 grid. */
export function markShapes({ bowl, half, point }: MarkColors): string {
  return [
    `<path d="M6 6V32A26 26 0 0 0 58 32V6H48V32A16 16 0 0 1 16 32V6Z" fill="${bowl}"/>`,
    `<path d="M20 32H44A12 12 0 0 1 20 32Z" fill="${half}"/>`,
    `<circle cx="32" cy="21" r="7" fill="${point}"/>`,
  ].join('');
}
