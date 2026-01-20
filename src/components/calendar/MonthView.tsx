import { useMemo, useState } from 'react';
import { useStore } from '../../store/useStore';
import type { CalendarEvent } from '../../types';
import { EventCard } from './EventCard';
import { EventModal } from './EventModal';
import {
  getCalendarDays,
  formatDayNumber,
  isSameDay,
  isSameMonth,
  parseISO,
} from '../../utils/dateUtils';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function MonthView() {
  const { selectedDate, events, addEvent, updateEvent, deleteEvent } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [clickedDate, setClickedDate] = useState<Date | undefined>();

  const calendarDays = useMemo(() => getCalendarDays(selectedDate), [selectedDate]);
  const today = new Date();

  const getEventsForDay = (day: Date) => {
    return events.filter((event) => isSameDay(parseISO(event.startTime), day));
  };

  const handleDayClick = (day: Date) => {
    setSelectedEvent(null);
    setClickedDate(day);
    setModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedEvent(event);
    setClickedDate(undefined);
    setModalOpen(true);
  };

  const handleSave = (eventData: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (selectedEvent) {
      updateEvent(selectedEvent.id, eventData);
    } else {
      addEvent(eventData);
    }
  };

  const handleDelete = () => {
    if (selectedEvent) {
      deleteEvent(selectedEvent.id);
      setModalOpen(false);
    }
  };

  return (
    <div className="bg-bg-card rounded-xl border border-border overflow-hidden">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-border">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="p-3 text-center text-xs font-medium text-text-muted uppercase"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {calendarDays.map((day) => {
          const isToday = isSameDay(day, today);
          const isCurrentMonth = isSameMonth(day, selectedDate);
          const dayEvents = getEventsForDay(day);

          return (
            <div
              key={day.toISOString()}
              onClick={() => handleDayClick(day)}
              className={`min-h-[100px] p-2 border-b border-r border-border cursor-pointer transition-colors hover:bg-bg-hover/50 ${
                !isCurrentMonth ? 'opacity-40' : ''
              } ${isToday ? 'bg-accent-green/5' : ''}`}
            >
              <div
                className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium mb-1 ${
                  isToday
                    ? 'bg-accent-green text-bg-primary'
                    : 'text-text-primary'
                }`}
              >
                {formatDayNumber(day)}
              </div>

              <div className="space-y-1">
                {dayEvents.slice(0, 3).map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    compact
                    onClick={() => handleEventClick(event, {} as React.MouseEvent)}
                  />
                ))}
                {dayEvents.length > 3 && (
                  <p className="text-xs text-text-muted px-1">
                    +{dayEvents.length - 3} more
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <EventModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedEvent(null);
        }}
        onSave={handleSave}
        onDelete={selectedEvent ? handleDelete : undefined}
        event={selectedEvent}
        defaultDate={clickedDate}
      />
    </div>
  );
}
