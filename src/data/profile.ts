// Each section's content lives in its own file under src/data/ so content PRs
// don't conflict. Empty lists are not rendered.
import type { Link } from './types';

export const profile = {
  name: 'Ujjawal Dwivedi',
  headline: 'Machine Learning Engineer',
  location: 'Washington, DC',
  about: [
    'I am a machine learning engineer specializing in deep learning and predictive modeling. Most of my work is in real estate, where I build models that forecast home prices and measure how uncertain each forecast is.',
    'I have built a neural network that forecasts ZIP-level prices one and two months ahead, a system that recommends what to bid by weighing the fee against the chance of winning, and 3D networks that outline brain tumors in MRI scans. As a graduate research assistant at George Washington University, I fine-tuned language models for text classification.',
    'I also work through the math behind these models and implement it from scratch, because I want to know why they work and when they will fail.',
  ] as string[],
  links: [{ label: 'GitHub', href: 'https://github.com/ujjawal40' }] as Link[],
};
