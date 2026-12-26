// Each section's content lives in its own file under src/data/ so content PRs
// don't conflict. Empty lists are not rendered.
import type { Link } from './types';

export const profile = {
  name: 'Ujjawal Dwivedi',
  headline: 'Machine Learning Engineer',
  location: 'Washington, DC',
  about: [
    'I work on deep learning and predictive systems. Much of my applied ML work is in real estate, especially predicting property prices: where they are heading, and how certain a forecast can be.',
    'I have also fine-tuned language models as a graduate research assistant and worked on segmenting brain tumors in MRI scans.',
    'I love math and physics, and it shows in my side projects: an interactive quantum physics course, a from-scratch path through the math behind machine learning, and music written as equations. Away from the screen, I am into martial arts, football, poetry and literature.',
  ] as string[],
  links: [{ label: 'GitHub', href: 'https://github.com/ujjawal40' }] as Link[],
};
