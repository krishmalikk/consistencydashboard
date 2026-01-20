import { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { Select } from '../ui/Select';
import type { CalendarEvent, EventCategory } from '../../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../../types';
import { format } from '../../utils/dateUtils';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onDelete?: () => void;
  event?: CalendarEvent | null;
  defaultDate?: Date;
  defaultHour?: number;
}

const categoryOptions = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

export function EventModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  event,
  defaultDate,
  defaultHour,
}: EventModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<EventCategory>('personal');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurrenceFrequency, setRecurrenceFrequency] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  useEffect(() => {
    if (event) {
      setTitle(event.title);
      setDescription(event.description || '');
      setCategory(event.category);
      const startDate = new Date(event.startTime);
      const endDate = new Date(event.endTime);
      setDate(format(startDate, 'yyyy-MM-dd'));
      setStartTime(format(startDate, 'HH:mm'));
      setEndTime(format(endDate, 'HH:mm'));
      setIsRecurring(event.isRecurring);
      if (event.recurrence) {
        setRecurrenceFrequency(event.recurrence.frequency);
      }
    } else if (defaultDate) {
      setDate(format(defaultDate, 'yyyy-MM-dd'));
      if (defaultHour !== undefined) {
        setStartTime(`${defaultHour.toString().padStart(2, '0')}:00`);
        setEndTime(`${(defaultHour + 1).toString().padStart(2, '0')}:00`);
      }
    } else {
      // Reset form
      setTitle('');
      setDescription('');
      setCategory('personal');
      setDate(format(new Date(), 'yyyy-MM-dd'));
      setStartTime('09:00');
      setEndTime('10:00');
      setIsRecurring(false);
      setRecurrenceFrequency('weekly');
    }
  }, [event, defaultDate, defaultHour, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const startDateTime = new Date(`${date}T${startTime}`);
    const endDateTime = new Date(`${date}T${endTime}`);

    onSave({
      title,
      description: description || undefined,
      category,
      color: CATEGORY_COLORS[category],
      startTime: startDateTime.toISOString(),
      endTime: endDateTime.toISOString(),
      isRecurring,
      recurrence: isRecurring
        ? {
            frequency: recurrenceFrequency,
          }
        : undefined,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={event ? 'Edit Event' : 'New Event'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Event title"
          required
        />

        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details..."
          rows={3}
        />

        <Select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value as EventCategory)}
          options={categoryOptions}
        />

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
          <Input
            label="End Time"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="recurring"
            checked={isRecurring}
            onChange={(e) => setIsRecurring(e.target.checked)}
            className="w-4 h-4 rounded border-border bg-bg-secondary text-accent-green focus:ring-accent-green"
          />
          <label htmlFor="recurring" className="text-sm text-text-secondary">
            Recurring event
          </label>
        </div>

        {isRecurring && (
          <Select
            label="Repeat"
            value={recurrenceFrequency}
            onChange={(e) => setRecurrenceFrequency(e.target.value as 'daily' | 'weekly' | 'monthly')}
            options={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
              { value: 'monthly', label: 'Monthly' },
            ]}
          />
        )}

        <div className="flex gap-3 pt-4">
          {event && onDelete && (
            <Button type="button" variant="danger" onClick={onDelete}>
              Delete
            </Button>
          )}
          <div className="flex-1" />
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{event ? 'Update' : 'Create'}</Button>
        </div>
      </form>
    </Modal>
  );
}
