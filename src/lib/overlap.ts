// Overlap scores for the FCN section of the brain tumor write-up.

/** IoU of a single region with the given Dice score. */
export function iouFromDice(dice: number): number {
  return dice / (2 - dice);
}

/** Dice from pixel counts, with the smoothing term used in the FCN code. */
export function smoothedDice(
  overlap: number,
  predicted: number,
  actual: number,
  epsilon = 0.001,
): number {
  return (2 * overlap + epsilon) / (predicted + actual + epsilon);
}
