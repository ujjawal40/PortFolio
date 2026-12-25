import type { CoverName } from './types';

export interface Project {
  name: string;
  repo: string; // "owner/name" on GitHub
  summary: string;
  tags: string[];
  cover: CoverName;
  demo?: string;
  featured?: boolean;
}

// Curated list. Summaries are written and approved in review before merge.
export const projects: Project[] = [
  {
    name: 'Bid Recommendation System',
    cover: 'bid',
    repo: 'ujjawal40/BidRecommendationSystem',
    summary:
      'Recommends a bid fee for commercial real-estate appraisal engagements by maximizing expected value, P(win) × fee, using two LightGBM models: one predicts the fee, the other the chance of winning. Built for Global Stat Solutions.',
    tags: ['LightGBM', 'Python', 'Expected value', 'Real estate'],
  },
  {
    name: 'Residential Property Valuation',
    cover: 'valuation',
    repo: 'ujjawal40/Residential-Property-Valuation-via-Latent-Manifolds-and-Multi-Task-Quantile-Regression',
    summary:
      'House-price forecasting at ZIP × month level with a multi-task, multi-quantile neural net checked by rolling backtests, plus an experimental model that splits price into intrinsic value and a learned spatial-desirability surface.',
    tags: ['PyTorch', 'Quantile regression', 'Spatio-temporal', 'Real estate'],
  },
  {
    name: 'Brain Tumor Segmentation (BraTS 2024)',
    cover: 'brain',
    repo: 'ujjawal40/DL_Group5',
    summary:
      '3D U-Net and Residual 3D U-Net models that label four brain tumor regions, voxel by voxel, in post-treatment MRI scans from the BraTS 2024 dataset, plus 2D FCN baselines built on VGG16.',
    tags: ['PyTorch', 'Deep learning', '3D U-Net', 'Transfer learning', 'Medical imaging'],
  },
  {
    name: 'Quantum Visual',
    cover: 'quantum',
    repo: 'ujjawal40/quantum-visual',
    demo: 'https://ujjawal40.github.io/quantum-visual/',
    summary:
      'A free, interactive quantum physics course for grades 11–12, from the atom to electron spin and the qubit. Every lesson has a live simulation and a Python notebook lab.',
    tags: ['JavaScript', 'Physics', 'Education'],
  },
  {
    name: 'Gnosis',
    cover: 'gnosis',
    repo: 'ujjawal40/Gnosis',
    summary:
      'A first-principles path through the mathematics of intelligence, from linear algebra to research frontiers, implementing every concept from scratch before using a library.',
    tags: ['Math', 'Python', 'From scratch'],
  },
  {
    name: 'Desmos Music',
    cover: 'music',
    repo: 'ujjawal40/desmos-music',
    summary:
      "Composes music as math functions in the Desmos graphing calculator: each voice is a curve you can see and hear through Desmos's tone() function.",
    tags: ['Math', 'Music', 'Python'],
  },
];
