import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { WeekView } from './WeekView';
import { MonthView } from './MonthView';
import { EventModal } from './EventModal';
import type { CalendarEvent } from '../../types';
import { formatMonthYear, formatWeekRange, navigateDate } from '../../utils/dateUtils';

export function CalendarView() {
  const {
    selectedDate,
    setSelectedDate,
    calendarView,
    setCalendarView,
    addEvent,
  } = useStore();
  const [newEventModalOpen, setNewEventModalOpen] = useState(false);

  const handleNavigate = (direction: 'prev' | 'next') => {
    setSelectedDate(navigateDate(selectedDate, direction, calendarView));
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  const handleAddEvent = (eventData: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => {
    addEvent(eventData);
  };

  return (
    <div className="space-y-4">
      {/* Header controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-text-primary">
            {calendarView === 'week'
              ? formatWeekRange(selectedDate)
              : formatMonthYear(selectedDate)}
          </h2>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => handleNavigate('prev')}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="sm" onClick={handleToday}>
              Today
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handleNavigate('next')}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex bg-bg-secondary rounded-lg p-1">
            <button
              onClick={() => setCalendarView('week')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                calendarView === 'week'
                  ? 'bg-accent-green text-bg-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setCalendarView('month')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                calendarView === 'month'
                  ? 'bg-accent-green text-bg-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Month
            </button>
          </div>

          <Button onClick={() => setNewEventModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </div>
      </div>

      {/* Calendar view */}
      {calendarView === 'week' ? <WeekView /> : <MonthView />}

      <EventModal
        isOpen={newEventModalOpen}
        onClose={() => setNewEventModalOpen(false)}
        onSave={handleAddEvent}
        defaultDate={selectedDate}
      />
    </div>
  );
}
