// Size and parameter arithmetic for the FCN section of the brain tumor write-up.

/** Output side length of a convolution or pooling layer. */
export function convSize(input: number, kernel: number, stride = 1, padding = 0): number {
  return Math.floor((input + 2 * padding - kernel) / stride) + 1;
}

/** Output side length of a transposed convolution. */
export function transposedSize(input: number, kernel: number, stride = 1, padding = 0): number {
  return (input - 1) * stride + kernel - 2 * padding;
}

/** Learnable parameters of a 2D convolution, bias included. */
export function convParams(inChannels: number, outChannels: number, kernel: number): number {
  return inChannels * outChannels * kernel ** 2 + outChannels;
}
