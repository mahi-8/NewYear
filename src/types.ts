export interface MemoryAnswers {
  happiestMoment: string;
  funniestMemory: string;
  lesson: string;
  yearWord: string;
}

export type AppView = 'opening' | 'book';

export type CelebrationPhase = 'idle' | 'celebrating' | 'complete';

export const LESSON_OPTIONS = [
  {
    id: 'kinder',
    label: 'To be kinder to myself.',
    note: 'Softness counts as strength.',
  },
  {
    id: 'growing',
    label: 'To keep growing.',
    note: 'Slow progress is still progress.',
  },
  {
    id: 'peace',
    label: 'To protect my peace.',
    note: 'Quiet boundaries feel good.',
  },
  {
    id: 'new',
    label: 'To try new things.',
    note: 'Curiosity keeps life bright.',
  },
] as const;

export const YEAR_WORD_OPTIONS = [
  {
    id: 'unexpected',
    label: 'Unexpected.',
    code: 'POSTMARK · 2026',
    accent: '#8A7355',
  },
  {
    id: 'beautiful',
    label: 'Beautiful.',
    code: 'KEEPSAKE · 2026',
    accent: '#B57B74',
  },
  {
    id: 'chaotic',
    label: 'Chaotic.',
    code: 'ARCHIVED · 2026',
    accent: '#5B6C82',
  },
  {
    id: 'transformative',
    label: 'Transformative.',
    code: 'CHAPTER · 2026',
    accent: '#A68240',
  },
] as const;

export const COMEDY_JOKES = [
  {
    id: 'patience',
    text: "2026 taught me patience. Unfortunately, I still don't have any.",
    doodleNote: 'still working on it...',
    tilt: '-1.4deg',
    tapeColor: 'rose' as const,
  },
  {
    id: 'resolutions',
    text: 'My 2027 resolution? To stop making resolutions.',
    doodleNote: 'best plan yet',
    tilt: '1.1deg',
    tapeColor: 'gold' as const,
  },
  {
    id: 'character',
    text: "Dear 2026, thanks for the character development. I didn't ask for it.",
    doodleNote: 'no more plot twists pls',
    tilt: '-0.8deg',
    tapeColor: 'sage' as const,
  },
] as const;

export const EMPTY_ANSWERS: MemoryAnswers = {
  happiestMoment: '',
  funniestMemory: '',
  lesson: '',
  yearWord: '',
};
