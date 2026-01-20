import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { Textarea } from '../ui/Input';
import { TagSelector } from './TagSelector';
import type { ReflectionEntry, ReflectionTag } from '../../types';
import { REFLECTION_PROMPTS } from '../../types';

interface ReflectionEditorProps {
  reflection?: ReflectionEntry | null;
  date: string;
  onSave: (data: Omit<ReflectionEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export function ReflectionEditor({
  reflection,
  date,
  onSave,
  onCancel,
}: ReflectionEditorProps) {
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<ReflectionTag[]>([]);
  const [prompt, setPrompt] = useState<string | undefined>();
  const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5 | undefined>();

  useEffect(() => {
    if (reflection) {
      setContent(reflection.content);
      setTags(reflection.tags);
      setPrompt(reflection.prompt);
      setMood(reflection.mood);
    } else {
      setContent('');
      setTags([]);
      setPrompt(undefined);
      setMood(undefined);
    }
  }, [reflection]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    onSave({
      date,
      content: content.trim(),
      tags,
      prompt,
      mood,
    });
  };

  const insertPrompt = (promptText: string) => {
    setPrompt(promptText);
    setContent((prev) => (prev ? `${prev}\n\n${promptText}\n` : `${promptText}\n`));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Prompts */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-accent-green" />
          <span className="text-sm font-medium text-text-secondary">
            Need inspiration?
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {REFLECTION_PROMPTS.slice(0, 5).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => insertPrompt(p)}
              className="px-3 py-1.5 text-xs bg-bg-secondary hover:bg-bg-hover border border-border rounded-full text-text-secondary hover:text-text-primary transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind today?"
          rows={10}
          className="text-base leading-relaxed"
        />
      </div>

      {/* Mood selector */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          How are you feeling?
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((value) => {
            const isSelected = mood === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setMood(isSelected ? undefined : (value as 1 | 2 | 3 | 4 | 5))}
                className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center gap-0.5 transition-all ${
                  isSelected
                    ? 'bg-accent-green text-bg-primary ring-2 ring-accent-green ring-offset-2 ring-offset-bg-card'
                    : 'bg-bg-secondary hover:bg-bg-hover text-text-secondary'
                }`}
              >
                <span className="text-lg font-bold">{value}</span>
              </button>
            );
          })}
        </div>
        <div className="flex justify-between text-xs text-text-muted mt-1 px-1">
          <span>Bad</span>
          <span>Great</span>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Tags
        </label>
        <TagSelector selectedTags={tags} onChange={setTags} />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-border">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!content.trim()}>
          {reflection ? 'Update' : 'Save'} Reflection
        </Button>
      </div>
    </form>
  );
}
