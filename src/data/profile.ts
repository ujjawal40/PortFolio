// Each section's content lives in its own file under src/data/ so content PRs
// don't conflict. Empty lists are not rendered.
import type { Link } from './types';

export const profile = {
  name: 'Ujjawal Dwivedi',
  headline: 'Machine Learning Engineer',
  location: 'Washington, DC',
  about: [
    'I am a generalist in what I explore and a specialist in what I build. My specialty is deep learning and predictive systems: models that learn from real-world data, forecast what comes next, and show how certain they are.',
    'I apply that most in real estate, but the ideas travel. I have used them on numbers, language and images, and I enjoy moving between fields to see what carries over.',
    'The same curiosity draws me to math and physics, and beyond work to martial arts, football, poetry and literature.',
  ] as string[],
  links: [{ label: 'GitHub', href: 'https://github.com/ujjawal40' }] as Link[],
};
