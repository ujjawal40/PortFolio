export interface Project {
  name: string;
  repo: string; // "owner/name" on GitHub
  summary: string;
  tags: string[];
  demo?: string;
  featured?: boolean;
}

// Curated list. Summaries are written and approved in review before merge.
export const projects: Project[] = [];
