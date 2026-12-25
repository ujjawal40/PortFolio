import { describe, expect, it } from 'vitest';
import { markShapes } from '../src/lib/logo';

describe('markShapes', () => {
  const svg = markShapes({ bowl: 'black', half: 'teal', point: 'red' });

  it('draws the bowl, the half disc and the point in their own colours', () => {
    expect(svg.match(/fill="[a-z]+"/g)).toEqual(['fill="black"', 'fill="teal"', 'fill="red"']);
  });
});
