/** Map a value from a data domain onto a pixel range. */
export function linearScale(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const k = d1 === d0 ? 0 : (r1 - r0) / (d1 - d0);
  return (v: number) => r0 + (v - d0) * k;
}

/** Round, evenly spaced axis ticks covering [min, max] (steps of 1, 2, 2.5 or 5 x 10^n). */
export function niceTicks(min: number, max: number, count = 5): number[] {
  if (!(max > min)) return [min];
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const ticks: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-9; v += step) {
    ticks.push(Number(v.toFixed(10)));
  }
  return ticks;
}

/** `steps` evenly spaced values from start to end, inclusive. */
export function linspace(start: number, end: number, steps: number): number[] {
  if (steps < 2) return [start];
  return Array.from({ length: steps }, (_, i) => start + ((end - start) * i) / (steps - 1));
}
