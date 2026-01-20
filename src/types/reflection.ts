export type ReflectionTag =
  | 'burnout'
  | 'exam_week'
  | 'travel'
  | 'interviews'
  | 'reset'
  | 'growth'
  | 'stress'
  | 'gratitude'
  | 'productivity'
  | 'social';

export interface ReflectionEntry {
  id: string;
  date: string; // ISO date string
  content: string;
  tags: ReflectionTag[];
  prompt?: string;
  linkedEventIds?: string[];
  mood?: 1 | 2 | 3 | 4 | 5; // 1 = bad, 5 = great
  createdAt: string;
  updatedAt: string;
}

export const TAG_COLORS: Record<ReflectionTag, string> = {
  burnout: '#ef4444',
  exam_week: '#f59e0b',
  travel: '#3b82f6',
  interviews: '#4ecdc4',
  reset: '#22c55e',
  growth: '#7ed957',
  stress: '#ec4899',
  gratitude: '#a78bfa',
  productivity: '#14b8a6',
  social: '#f97316',
};

export const TAG_LABELS: Record<ReflectionTag, string> = {
  burnout: 'Burnout',
  exam_week: 'Exam Week',
  travel: 'Travel',
  interviews: 'Interviews',
  reset: 'Reset',
  growth: 'Growth',
  stress: 'Stress',
  gratitude: 'Gratitude',
  productivity: 'Productivity',
  social: 'Social',
};

export const REFLECTION_PROMPTS = [
  'What felt heavy this week?',
  'What felt easy?',
  'What am I avoiding?',
  'What am I grateful for today?',
  'What would make tomorrow great?',
  'What lesson did I learn this week?',
  'How am I feeling right now?',
  'What do I need more of in my life?',
  'What drained my energy today?',
  'What gave me energy today?',
];
