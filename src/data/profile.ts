// All personal content lives here (and in projects.ts) so the layout never
// needs to change when the content does. Empty fields/lists are simply not
// rendered — fill them in through reviewed PRs.

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  title: string;
  org: string;
  location?: string;
  start: string; // e.g. "Jan 2026"
  end?: string; // omit for current role
  points: string[];
}

export interface Degree {
  degree: string;
  school: string;
  location?: string;
  start: string;
  end: string;
  details: string[];
}

export interface Interest {
  name: string;
  note: string;
}

export const profile = {
  name: 'Ujjawal Dwivedi',
  headline: 'Machine Learning Engineer',
  location: 'Washington, DC',
  // Short intro paragraph(s) — to be written with Ujjawal.
  about: [] as string[],
  links: [{ label: 'GitHub', href: 'https://github.com/ujjawal40' }] as Link[],
  experience: [] as Role[],
  education: [] as Degree[],
  interests: [] as Interest[],
};
