import { useState, useEffect } from 'react';
import { RefreshCw, ExternalLink, Plus, Sparkles } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { fetchInternshipPostings, clearInternshipCache } from '../../services/github';
import { Button } from '../ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import type { InternshipPosting } from '../../types';

export function OpportunitiesFeed() {
  const { internshipPostings, setInternshipPostings, addInternship, markPostingAsAdded } = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPostings = async (refresh = false) => {
    setIsLoading(true);
    setError(null);

    if (refresh) {
      clearInternshipCache();
    }

    try {
      const postings = await fetchInternshipPostings();
      setInternshipPostings(postings);
    } catch (err) {
      setError('Failed to load internship postings');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (internshipPostings.length === 0) {
      loadPostings();
    }
  }, []);

  const handleAddToTracker = (posting: InternshipPosting) => {
    addInternship({
      company: posting.company,
      role: posting.role,
      location: posting.location,
      url: posting.url,
      status: 'not_applied',
      applicationDate: null,
      notes: '',
    });
    markPostingAsAdded(posting.id);
  };

  return (
    <Card variant="bordered" className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent-green" />
          <CardTitle>New Opportunities</CardTitle>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => loadPostings(true)}
          disabled={isLoading}
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        {error && (
          <div className="p-4 text-center text-red-400 text-sm">{error}</div>
        )}

        {isLoading && internshipPostings.length === 0 && (
          <div className="p-8 text-center">
            <RefreshCw className="w-6 h-6 text-text-muted animate-spin mx-auto mb-2" />
            <p className="text-text-muted text-sm">Loading opportunities...</p>
          </div>
        )}

        {!isLoading && internshipPostings.length === 0 && !error && (
          <div className="p-8 text-center text-text-muted text-sm">
            No postings found. Try refreshing.
          </div>
        )}

        <div className="max-h-[500px] overflow-y-auto">
          {internshipPostings.slice(0, 50).map((posting) => (
            <div
              key={posting.id}
              className={`p-4 border-b border-border hover:bg-bg-hover/50 transition-colors ${
                !posting.isNew ? 'opacity-50' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-text-primary truncate">
                      {posting.company}
                    </h4>
                    {posting.url && (
                      <a
                        href={posting.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-muted hover:text-accent-green flex-shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary mt-0.5 truncate">
                    {posting.role}
                  </p>
                  <p className="text-xs text-text-muted mt-1">{posting.location}</p>
                </div>

                {posting.isNew && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleAddToTracker(posting)}
                    className="flex-shrink-0 text-accent-green hover:text-accent-lime"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {internshipPostings.length > 50 && (
          <div className="p-3 text-center text-sm text-text-muted border-t border-border">
            Showing 50 of {internshipPostings.length} postings
          </div>
        )}
      </CardContent>
    </Card>
  );
}
