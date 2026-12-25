export interface Link {
  label: string;
  href: string;
}

export interface Role {
  title: string;
  org: string;
  location?: string;
  start?: string; // e.g. "Jan 2026"
  end?: string; // omit for current role
  points: string[];
}

export interface Degree {
  degree: string;
  school: string;
  location?: string;
  dates: string; // e.g. "Class of 2025" or "2023 – 2025"
  details: string[];
}

export interface Interest {
  name: string;
  note?: string;
  icon?: string; // a single emoji shown on the tile
}

/** Cover artwork available in src/components/covers. */
export type CoverName = 'home' | 'bid' | 'valuation' | 'brain' | 'quantum' | 'gnosis' | 'music';
