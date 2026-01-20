import type { CalendarEvent } from '../../types';
import { formatTime } from '../../utils/dateUtils';

interface EventCardProps {
  event: CalendarEvent;
  onClick?: (e: React.MouseEvent) => void;
  compact?: boolean;
}

export function EventCard({ event, onClick, compact = false }: EventCardProps) {
  if (compact) {
    return (
      <div
        onClick={onClick}
        className="px-2 py-1 rounded text-xs font-medium truncate cursor-pointer transition-opacity hover:opacity-80"
        style={{ backgroundColor: `${event.color}20`, color: event.color }}
      >
        {event.title}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="h-full mx-1 rounded-lg p-2 cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg overflow-hidden"
      style={{
        backgroundColor: `${event.color}15`,
        borderLeft: `3px solid ${event.color}`,
      }}
    >
      <p
        className="font-medium text-sm truncate"
        style={{ color: event.color }}
      >
        {event.title}
      </p>
      <p className="text-xs text-text-secondary mt-0.5">
        {formatTime(event.startTime)} - {formatTime(event.endTime)}
      </p>
      {event.description && (
        <p className="text-xs text-text-muted mt-1 truncate">
          {event.description}
        </p>
      )}
    </div>
  );
}
