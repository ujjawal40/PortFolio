import { education } from './education';
import { experience } from './experience';
import { interests } from './interests';
import { projects } from './projects';
import { visibleSections } from '../lib/sections';

/** Home-page sections that have content, in page order. */
export const sections = visibleSections([
  { id: 'experience', label: 'Experience', count: experience.length },
  { id: 'projects', label: 'Projects', count: projects.length },
  { id: 'education', label: 'Education', count: education.length },
  { id: 'interests', label: 'Interests', count: interests.length },
]);
