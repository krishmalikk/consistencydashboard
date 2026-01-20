import { Edit2, Trash2 } from 'lucide-react';
import type { ReflectionEntry as ReflectionEntryType } from '../../types';
import { TAG_COLORS, TAG_LABELS } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate } from '../../utils/dateUtils';

interface ReflectionEntryProps {
  reflection: ReflectionEntryType;
  isSelected: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ReflectionEntryCard({
  reflection,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}: ReflectionEntryProps) {
  const moodLabels = ['Bad', 'Low', 'Okay', 'Good', 'Great'];

  return (
    <div
      onClick={onSelect}
      className={`p-4 border-b border-border cursor-pointer transition-colors ${
        isSelected ? 'bg-accent-green/5 border-l-2 border-l-accent-green' : 'hover:bg-bg-hover/50'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-text-primary">
              {formatDate(reflection.date)}
            </span>
            {reflection.mood && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `hsl(${(reflection.mood - 1) * 30}, 70%, 40%)20`,
                  color: `hsl(${(reflection.mood - 1) * 30}, 70%, 50%)`,
                }}
              >
                {moodLabels[reflection.mood - 1]}
              </span>
            )}
          </div>

          <p className="text-sm text-text-secondary line-clamp-2 mb-2">
            {reflection.content}
          </p>

          {reflection.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {reflection.tags.map((tag) => (
                <Badge key={tag} color={TAG_COLORS[tag]} size="sm">
                  {TAG_LABELS[tag]}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-1"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 text-red-400 hover:text-red-300"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
