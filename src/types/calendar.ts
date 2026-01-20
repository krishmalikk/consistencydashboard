export type EventCategory = 'class' | 'exam' | 'meeting' | 'trip' | 'personal' | 'interview';

export interface RecurrenceRule {
  frequency: 'daily' | 'weekly' | 'monthly';
  endDate?: string;
  daysOfWeek?: number[]; // 0-6 for weekly (0 = Sunday)
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: string; // ISO datetime
  endTime: string; // ISO datetime
  category: EventCategory;
  color: string;
  isRecurring: boolean;
  recurrence?: RecurrenceRule;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarViewState {
  view: 'week' | 'month';
  currentDate: Date;
}

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  class: '#7ed957',
  exam: '#ef4444',
  meeting: '#3b82f6',
  trip: '#f59e0b',
  personal: '#8b5cf6',
  interview: '#4ecdc4',
};

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  class: 'Class',
  exam: 'Exam',
  meeting: 'Meeting',
  trip: 'Trip',
  personal: 'Personal',
  interview: 'Interview',
};
