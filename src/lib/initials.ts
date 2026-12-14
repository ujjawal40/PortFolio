/** First letters of the first two words of a name, upper-cased: "Ujjawal Dwivedi" -> "UD". */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
