export interface Section {
  id: string;
  label: string;
}

/** Keep only the sections that have at least one item, in the given order. */
export function visibleSections(entries: (Section & { count: number })[]): Section[] {
  return entries.filter((s) => s.count > 0).map(({ id, label }) => ({ id, label }));
}
