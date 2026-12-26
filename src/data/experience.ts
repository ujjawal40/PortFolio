import type { Role } from './types';

export const experience: Role[] = [
  {
    title: 'Machine Learning Engineer',
    org: 'Stanley Martin Homes',
    points: [],
  },
  {
    title: 'Graduate Research Assistant',
    org: 'The George Washington University',
    location: 'Washington, DC',
    start: 'Aug 2024',
    end: 'Jan 2025',
    points: [
      'Built sentiment classifiers with LSTM and random forest models on top of an NLP preprocessing pipeline, reaching 90% accuracy.',
      'Fine-tuned language models with LoRA, cutting training cost by 35% while keeping 89% classification accuracy.',
      'Adapted GPT-based models to domain-specific classification tasks, improving accuracy by 22%.',
      'Used reinforcement learning to guide hyperparameter search, cutting training time by 25%.',
    ],
  },
];
