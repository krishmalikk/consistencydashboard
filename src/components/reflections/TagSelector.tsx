import type { ReflectionTag } from '../../types';
import { TAG_COLORS, TAG_LABELS } from '../../types';

interface TagSelectorProps {
  selectedTags: ReflectionTag[];
  onChange: (tags: ReflectionTag[]) => void;
}

const ALL_TAGS = Object.keys(TAG_LABELS) as ReflectionTag[];

export function TagSelector({ selectedTags, onChange }: TagSelectorProps) {
  const toggleTag = (tag: ReflectionTag) => {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter((t) => t !== tag));
    } else {
      onChange([...selectedTags, tag]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {ALL_TAGS.map((tag) => {
        const isSelected = selectedTags.includes(tag);
        const color = TAG_COLORS[tag];

        return (
          <button
            key={tag}
            type="button"
            onClick={() => toggleTag(tag)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              isSelected
                ? 'ring-2 ring-offset-2 ring-offset-bg-card'
                : 'hover:opacity-80'
            }`}
            style={{
              backgroundColor: isSelected ? color : `${color}20`,
              color: isSelected ? '#0d0d0d' : color,
              // @ts-expect-error CSS variable for Tailwind ring color
              '--tw-ring-color': isSelected ? color : undefined,
            }}
          >
            {TAG_LABELS[tag]}
          </button>
        );
      })}
    </div>
  );
}
