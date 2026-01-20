import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isSameMonth,
  addWeeks,
  addMonths,
  subWeeks,
  subMonths,
  isWithinInterval,
  parseISO,
  setHours,
  setMinutes,
  getHours,
  getMinutes,
} from 'date-fns';

export {
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  getHours,
  getMinutes,
};

export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date, { weekStartsOn: 0 });
  const end = endOfWeek(date, { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
}

export function getMonthDays(date: Date): Date[] {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return eachDayOfInterval({ start, end });
}

export function getCalendarDays(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
}

export function getHoursOfDay(): number[] {
  return Array.from({ length: 24 }, (_, i) => i);
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'h:mm a');
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, yyyy');
}

export function formatWeekDay(date: Date): string {
  return format(date, 'EEE');
}

export function formatDayNumber(date: Date): string {
  return format(date, 'd');
}

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}

export function formatWeekRange(date: Date): string {
  const start = startOfWeek(date, { weekStartsOn: 0 });
  const end = endOfWeek(date, { weekStartsOn: 0 });
  return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`;
}

export function navigateDate(
  date: Date,
  direction: 'prev' | 'next',
  view: 'week' | 'month'
): Date {
  if (view === 'week') {
    return direction === 'next' ? addWeeks(date, 1) : subWeeks(date, 1);
  }
  return direction === 'next' ? addMonths(date, 1) : subMonths(date, 1);
}

export function isEventInRange(
  eventStart: string,
  eventEnd: string,
  rangeStart: Date,
  rangeEnd: Date
): boolean {
  const start = parseISO(eventStart);
  const end = parseISO(eventEnd);
  return (
    isWithinInterval(start, { start: rangeStart, end: rangeEnd }) ||
    isWithinInterval(end, { start: rangeStart, end: rangeEnd }) ||
    (start <= rangeStart && end >= rangeEnd)
  );
}

export function createDateTimeString(date: Date, hours: number, minutes: number = 0): string {
  const newDate = setMinutes(setHours(date, hours), minutes);
  return newDate.toISOString();
}

export function getEventPosition(startTime: string, endTime: string): { top: number; height: number } {
  const start = parseISO(startTime);
  const end = parseISO(endTime);
  const startHour = getHours(start) + getMinutes(start) / 60;
  const endHour = getHours(end) + getMinutes(end) / 60;
  const top = startHour * 60; // 60px per hour
  const height = (endHour - startHour) * 60;
  return { top, height: Math.max(height, 30) }; // minimum 30px height
}
