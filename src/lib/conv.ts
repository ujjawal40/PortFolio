// Size and parameter arithmetic for the FCN section of the brain tumor write-up.

/** Output side length of a convolution or pooling layer. */
export function convSize(input: number, kernel: number, stride = 1, padding = 0): number {
  return Math.floor((input + 2 * padding - kernel) / stride) + 1;
}
