import { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { isSameDay, parseISO, format, getHours, getMinutes } from '../../utils/dateUtils';

export function MiniCalendar() {
  const { events, setActiveView } = useStore();
  const today = new Date();

  // Get today's events sorted by time
  const todayEvents = useMemo(() => {
    return events
      .filter((event) => isSameDay(parseISO(event.startTime), today))
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }, [events]);

  // Get time slots for display (8 AM - 6 PM)
  const timeSlots = useMemo(() => {
    const slots = [];
    for (let hour = 8; hour <= 18; hour += 2) {
      slots.push(hour);
    }
    return slots;
  }, []);

  const getEventStyle = (startTime: string, endTime: string) => {
    const start = parseISO(startTime);
    const end = parseISO(endTime);
    const startHour = getHours(start) + getMinutes(start) / 60;
    const endHour = getHours(end) + getMinutes(end) / 60;

    // Convert to percentage of visible range (8 AM - 6 PM = 10 hours)
    const visibleStart = 8;
    const visibleRange = 10;
    const topPercent = Math.max(0, ((startHour - visibleStart) / visibleRange) * 100);
    const heightPercent = Math.min(100 - topPercent, ((endHour - startHour) / visibleRange) * 100);

    return {
      top: `${topPercent}%`,
      height: `${Math.max(heightPercent, 5)}%`,
    };
  };

  const formatEventTime = (startTime: string) => {
    return format(parseISO(startTime), 'h:mm a');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            Today's Schedule
          </h3>
          <p className="text-sm text-text-secondary">
            {format(today, 'EEEE, MMMM d')}
          </p>
        </div>
        <span className="text-xs text-accent-green font-medium bg-accent-green/10 px-2 py-1 rounded-full">
          {todayEvents.length} {todayEvents.length === 1 ? 'class' : 'classes'}
        </span>
      </div>

      {/* Timeline */}
      <div className="flex-1 relative min-h-[280px]">
        {/* Time labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between py-1">
          {timeSlots.map((hour) => (
            <span key={hour} className="text-xs text-text-muted">
              {hour % 12 || 12}{hour < 12 ? 'a' : 'p'}
            </span>
          ))}
        </div>

        {/* Events area */}
        <div className="ml-14 relative h-full bg-bg-secondary/50 rounded-lg border border-border/50">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between py-1 pointer-events-none">
            {timeSlots.map((hour) => (
              <div key={hour} className="border-t border-border/30 w-full" />
            ))}
          </div>

          {/* Current time indicator */}
          {getHours(today) >= 8 && getHours(today) <= 18 && (
            <div
              className="absolute left-0 right-0 z-20 flex items-center"
              style={{
                top: `${((getHours(today) + getMinutes(today) / 60 - 8) / 10) * 100}%`,
              }}
            >
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="flex-1 h-0.5 bg-red-500/50" />
            </div>
          )}

          {/* Events */}
          {todayEvents.map((event) => {
            const style = getEventStyle(event.startTime, event.endTime);
            return (
              <div
                key={event.id}
                className="absolute left-1 right-1 rounded-md px-2 py-1 overflow-hidden cursor-pointer hover:opacity-90 transition-opacity z-10"
                style={{
                  ...style,
                  backgroundColor: event.color,
                }}
                onClick={() => setActiveView('calendar')}
              >
                <p className="text-xs font-medium text-white truncate">
                  {event.title.split(' - ')[0]}
                </p>
                <p className="text-[10px] text-white/80 truncate">
                  {formatEventTime(event.startTime)}
                </p>
              </div>
            );
          })}

          {/* Empty state */}
          {todayEvents.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-sm text-text-muted">No classes today</p>
            </div>
          )}
        </div>
      </div>

      {/* View all button */}
      <button
        onClick={() => setActiveView('calendar')}
        className="mt-4 w-full py-2 text-sm text-accent-green hover:bg-accent-green/10 rounded-lg transition-colors font-medium"
      >
        View full calendar
      </button>
    </div>
  );
}
