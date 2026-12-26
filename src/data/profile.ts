// Each section's content lives in its own file under src/data/ so content PRs
// don't conflict. Empty lists are not rendered.
import type { Link } from './types';

export const profile = {
  name: 'Ujjawal Dwivedi',
  headline: 'Machine Learning Engineer',
  location: 'Washington, DC',
  about: [
    'How much of the future can you learn from data? That question is behind most of what I do. I specialize in deep learning and predictive systems, from the math underneath to the software that runs them.',
    "I don't stay in one field. My work covers prices, text, images and recommendations, and my interests run from physics to poetry, and from football to martial arts.",
  ] as string[],
  links: [{ label: 'GitHub', href: 'https://github.com/ujjawal40' }] as Link[],
};
