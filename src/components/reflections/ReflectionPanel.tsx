import { useState, useMemo } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { ReflectionEntryCard } from './ReflectionEntry';
import { ReflectionEditor } from './ReflectionEditor';
import type { ReflectionEntry, ReflectionTag } from '../../types';
import { TAG_COLORS, TAG_LABELS } from '../../types';
import { format, formatDate } from '../../utils/dateUtils';

export function ReflectionPanel() {
  const { reflections, addReflection, updateReflection, deleteReflection } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTags, setFilterTags] = useState<ReflectionTag[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingReflection, setEditingReflection] = useState<ReflectionEntry | null>(null);

  const filteredReflections = useMemo(() => {
    let result = [...reflections];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((r) => r.content.toLowerCase().includes(query));
    }

    // Filter by tags
    if (filterTags.length > 0) {
      result = result.filter((r) => filterTags.some((tag) => r.tags.includes(tag)));
    }

    // Sort by date descending
    result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return result;
  }, [reflections, searchQuery, filterTags]);

  const selectedReflection = selectedId
    ? reflections.find((r) => r.id === selectedId)
    : null;

  const handleNewReflection = () => {
    setEditingReflection(null);
    setIsEditing(true);
    setSelectedId(null);
  };

  const handleEditReflection = (reflection: ReflectionEntry) => {
    setEditingReflection(reflection);
    setIsEditing(true);
  };

  const handleSave = (data: Omit<ReflectionEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingReflection) {
      updateReflection(editingReflection.id, data);
    } else {
      addReflection(data);
    }
    setIsEditing(false);
    setEditingReflection(null);
  };

  const handleDelete = (id: string) => {
    deleteReflection(id);
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const moodLabels = ['Bad', 'Low', 'Okay', 'Good', 'Great'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Reflections List */}
      <div className="lg:col-span-1">
        <Card variant="bordered" className="h-full">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <CardTitle>Reflections</CardTitle>
              <Button size="sm" onClick={handleNewReflection}>
                <Plus className="w-4 h-4 mr-1" />
                New
              </Button>
            </div>

            <Input
              placeholder="Search reflections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-sm"
            />

            <div className="flex flex-wrap gap-1">
              {(Object.keys(TAG_LABELS) as ReflectionTag[]).slice(0, 5).map((tag) => {
                const isActive = filterTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() =>
                      setFilterTags(
                        isActive
                          ? filterTags.filter((t) => t !== tag)
                          : [...filterTags, tag]
                      )
                    }
                    className={`px-2 py-1 rounded text-xs transition-colors ${
                      isActive
                        ? 'opacity-100'
                        : 'opacity-50 hover:opacity-75'
                    }`}
                    style={{
                      backgroundColor: `${TAG_COLORS[tag]}20`,
                      color: TAG_COLORS[tag],
                    }}
                  >
                    {TAG_LABELS[tag]}
                  </button>
                );
              })}
            </div>
          </CardHeader>

          <CardContent className="p-0 max-h-[600px] overflow-y-auto">
            {filteredReflections.length === 0 ? (
              <div className="p-8 text-center">
                <BookOpen className="w-10 h-10 text-text-muted mx-auto mb-3" />
                <p className="text-text-muted text-sm">
                  {reflections.length === 0
                    ? 'Start writing your first reflection'
                    : 'No reflections match your filters'}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filteredReflections.map((reflection) => (
                  <ReflectionEntryCard
                    key={reflection.id}
                    reflection={reflection}
                    isSelected={selectedId === reflection.id}
                    onSelect={() => {
                      setSelectedId(reflection.id);
                      setIsEditing(false);
                    }}
                    onEdit={() => handleEditReflection(reflection)}
                    onDelete={() => handleDelete(reflection.id)}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Editor / Viewer */}
      <div className="lg:col-span-2">
        <Card variant="bordered" className="h-full">
          {isEditing ? (
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                {editingReflection ? 'Edit Reflection' : 'New Reflection'}
              </h3>
              <ReflectionEditor
                reflection={editingReflection}
                date={editingReflection?.date || format(new Date(), 'yyyy-MM-dd')}
                onSave={handleSave}
                onCancel={() => {
                  setIsEditing(false);
                  setEditingReflection(null);
                }}
              />
            </CardContent>
          ) : selectedReflection ? (
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-text-primary">
                    {formatDate(selectedReflection.date)}
                  </h3>
                  {selectedReflection.mood && (
                    <p className="text-sm text-text-secondary mt-1">
                      Mood: {moodLabels[selectedReflection.mood - 1]}
                    </p>
                  )}
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleEditReflection(selectedReflection)}
                >
                  Edit
                </Button>
              </div>

              {selectedReflection.prompt && (
                <p className="text-sm text-accent-green italic mb-4">
                  {selectedReflection.prompt}
                </p>
              )}

              <div className="prose prose-invert max-w-none text-text-primary">
                <ReactMarkdown>{selectedReflection.content}</ReactMarkdown>
              </div>

              {selectedReflection.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border">
                  {selectedReflection.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-sm"
                      style={{
                        backgroundColor: `${TAG_COLORS[tag]}20`,
                        color: TAG_COLORS[tag],
                      }}
                    >
                      {TAG_LABELS[tag]}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          ) : (
            <CardContent className="p-6 flex items-center justify-center h-full min-h-[400px]">
              <div className="text-center">
                <BookOpen className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  Select a reflection
                </h3>
                <p className="text-text-muted text-sm mb-4">
                  Choose from the list or create a new one
                </p>
                <Button onClick={handleNewReflection}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Reflection
                </Button>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
