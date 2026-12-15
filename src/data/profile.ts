// Each section's content lives in its own file under src/data/ so content PRs
// don't conflict. Empty lists are not rendered.
import type { Link } from './types';

export const profile = {
  name: 'Ujjawal Dwivedi',
  headline: 'Machine Learning Engineer',
  location: 'Washington, DC',
  about: [
    'I work on deep learning and predictive systems. Much of my applied ML work is in real estate, especially predicting property prices.',
  ] as string[],
  links: [{ label: 'GitHub', href: 'https://github.com/ujjawal40' }] as Link[],
};
