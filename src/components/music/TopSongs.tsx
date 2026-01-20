import { ExternalLink, Play } from 'lucide-react';
import type { SpotifyTrack } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

interface TopSongsProps {
  tracks: SpotifyTrack[];
  isLoading?: boolean;
}

export function TopSongs({ tracks, isLoading }: TopSongsProps) {
  if (isLoading) {
    return (
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Top Tracks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-12 h-12 bg-bg-hover rounded" />
                <div className="flex-1">
                  <div className="h-4 bg-bg-hover rounded w-32 mb-2" />
                  <div className="h-3 bg-bg-hover rounded w-24" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="bordered">
      <CardHeader>
        <CardTitle>Top Tracks</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {tracks.map((track, index) => (
            <div
              key={track.id}
              className="flex items-center gap-4 p-4 hover:bg-bg-hover/50 transition-colors group"
            >
              <span className="w-6 text-center text-sm text-text-muted font-medium">
                {index + 1}
              </span>

              <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                {track.albumArt ? (
                  <img
                    src={track.albumArt}
                    alt={track.albumName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-bg-hover flex items-center justify-center">
                    <Play className="w-5 h-5 text-text-muted" />
                  </div>
                )}
                {track.previewUrl && (
                  <a
                    href={track.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  >
                    <Play className="w-6 h-6 text-white" />
                  </a>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-text-primary truncate">{track.name}</p>
                <p className="text-sm text-text-secondary truncate">{track.artist}</p>
              </div>

              <a
                href={track.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent-green opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
