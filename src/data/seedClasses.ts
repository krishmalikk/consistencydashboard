import { v4 as uuidv4 } from 'uuid';
import type { CalendarEvent } from '../types';

// Helper to create recurring class events for Spring 2026 semester
// Semester: Jan 20 - May 8, 2026
function createClassEvents(
  name: string,
  location: string,
  daysOfWeek: number[], // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  startHour: number,
  startMinute: number,
  endHour: number,
  endMinute: number,
  color: string
): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const semesterStart = new Date(2026, 0, 20); // Jan 20, 2026
  const semesterEnd = new Date(2026, 4, 8); // May 8, 2026

  const current = new Date(semesterStart);
  const now = new Date().toISOString();

  while (current <= semesterEnd) {
    if (daysOfWeek.includes(current.getDay())) {
      const startTime = new Date(current);
      startTime.setHours(startHour, startMinute, 0, 0);

      const endTime = new Date(current);
      endTime.setHours(endHour, endMinute, 0, 0);

      events.push({
        id: uuidv4(),
        title: name,
        description: location,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        category: 'class',
        color,
        isRecurring: false,
        createdAt: now,
        updatedAt: now,
      });
    }
    current.setDate(current.getDate() + 1);
  }

  return events;
}

// Class schedule from screenshot
export function getClassScheduleEvents(): CalendarEvent[] {
  const classColors = {
    cs496: '#7ed957',    // Programming Languages - green
    ma232: '#3b82f6',    // Linear Algebra - blue
    bio181: '#8b5cf6',   // Biology - purple
    cs456: '#f59e0b',    // ML Foundations - orange
    hli312: '#ec4899',   // Modern Literature - pink
  };

  const allEvents: CalendarEvent[] = [];

  // CS 496 - Programming Languages: MWF 10:00-10:50 AM, Edwin A. Stevens 230
  allEvents.push(
    ...createClassEvents(
      'CS 496 - Programming Languages',
      'Edwin A. Stevens 230',
      [1, 3, 5], // Mon, Wed, Fri
      10, 0,
      10, 50,
      classColors.cs496
    )
  );

  // MA 232 - Linear Algebra: TTh 12:30-1:45 PM, Gateway North 103
  allEvents.push(
    ...createClassEvents(
      'MA 232 - Linear Algebra',
      'Gateway North 103',
      [2, 4], // Tue, Thu
      12, 30,
      13, 45,
      classColors.ma232
    )
  );

  // BIO 181 - Biology: MWF 11:00-11:50 AM, McLean 104
  allEvents.push(
    ...createClassEvents(
      'BIO 181 - Biology',
      'McLean 104',
      [1, 3, 5], // Mon, Wed, Fri
      11, 0,
      11, 50,
      classColors.bio181
    )
  );

  // CS 456 - ML Foundations: TTh 2:00-3:15 PM, Edwin A. Stevens 230
  allEvents.push(
    ...createClassEvents(
      'CS 456 - ML Foundations',
      'Edwin A. Stevens 230',
      [2, 4], // Tue, Thu
      14, 0,
      15, 15,
      classColors.cs456
    )
  );

  // HLI 312 - Modern Literature: Th 9:00-11:30 AM, Gateway North 213
  allEvents.push(
    ...createClassEvents(
      'HLI 312 - Modern Literature',
      'Gateway North 213',
      [4], // Thu only
      9, 0,
      11, 30,
      classColors.hli312
    )
  );

  return allEvents;
}
