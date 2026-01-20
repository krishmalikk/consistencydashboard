import { useMemo, useState } from 'react';
import { useStore } from '../../store/useStore';
import type { CalendarEvent } from '../../types';
import { EventCard } from './EventCard';
import { EventModal } from './EventModal';
import {
  getWeekDays,
  formatWeekDay,
  formatDayNumber,
  isSameDay,
  parseISO,
  getHoursOfDay,
  getEventPosition,
} from '../../utils/dateUtils';

export function WeekView() {
  const { selectedDate, events, addEvent, updateEvent, deleteEvent } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [clickedDate, setClickedDate] = useState<Date | undefined>();
  const [clickedHour, setClickedHour] = useState<number | undefined>();

  const weekDays = useMemo(() => getWeekDays(selectedDate), [selectedDate]);
  const hours = getHoursOfDay();
  const today = new Date();

  const getEventsForDay = (day: Date) => {
    return events.filter((event) => isSameDay(parseISO(event.startTime), day));
  };

  const handleCellClick = (day: Date, hour: number) => {
    setSelectedEvent(null);
    setClickedDate(day);
    setClickedHour(hour);
    setModalOpen(true);
  };

  const handleEventClick = (event: CalendarEvent, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedEvent(event);
    setClickedDate(undefined);
    setClickedHour(undefined);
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
      {/* Header with days */}
      <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border">
        <div className="p-3 text-center text-text-muted text-sm" />
        {weekDays.map((day) => {
          const isToday = isSameDay(day, today);
          return (
            <div
              key={day.toISOString()}
              className={`p-3 text-center border-l border-border ${
                isToday ? 'bg-accent-green/5' : ''
              }`}
            >
              <p className="text-xs text-text-muted uppercase">
                {formatWeekDay(day)}
              </p>
              <p
                className={`text-2xl font-semibold mt-1 ${
                  isToday ? 'text-accent-green' : 'text-text-primary'
                }`}
              >
                {formatDayNumber(day)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Time grid */}
      <div className="max-h-[600px] overflow-y-auto">
        <div className="grid grid-cols-[60px_repeat(7,1fr)]">
          {hours.map((hour) => (
            <div key={hour} className="contents">
              {/* Time label */}
              <div className="h-[60px] pr-2 text-right text-xs text-text-muted flex items-start justify-end pt-0 -mt-2">
                {hour === 0 ? '' : `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`}
              </div>

              {/* Day cells */}
              {weekDays.map((day) => {
                const dayEvents = getEventsForDay(day);
                const isToday = isSameDay(day, today);

                return (
                  <div
                    key={`${day.toISOString()}-${hour}`}
                    className={`h-[60px] border-l border-t border-border relative cursor-pointer hover:bg-bg-hover/50 transition-colors ${
                      isToday ? 'bg-accent-green/5' : ''
                    }`}
                    onClick={() => handleCellClick(day, hour)}
                  >
                    {hour === 0 &&
                      dayEvents.map((event) => {
                        const { top, height } = getEventPosition(
                          event.startTime,
                          event.endTime
                        );
                        return (
                          <div
                            key={event.id}
                            style={{ top: `${top}px`, height: `${height}px` }}
                            className="absolute left-0 right-0 z-10"
                          >
                            <EventCard
                              event={event}
                              onClick={(e) => handleEventClick(event, e)}
                            />
                          </div>
                        );
                      })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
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
        defaultHour={clickedHour}
      />
    </div>
  );
}
