// Overlap scores for the FCN section of the brain tumor write-up.

/** IoU of a single region with the given Dice score. */
export function iouFromDice(dice: number): number {
  return dice / (2 - dice);
}
