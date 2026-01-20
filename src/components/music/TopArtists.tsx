import { ExternalLink, User } from 'lucide-react';
import type { SpotifyArtist } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

interface TopArtistsProps {
  artists: SpotifyArtist[];
  isLoading?: boolean;
}

export function TopArtists({ artists, isLoading }: TopArtistsProps) {
  if (isLoading) {
    return (
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Top Artists</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-bg-hover rounded-lg mb-2" />
                <div className="h-4 bg-bg-hover rounded w-20" />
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
        <CardTitle>Top Artists</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {artists.map((artist, index) => (
            <a
              key={artist.id}
              href={artist.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden mb-2">
                {artist.image ? (
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-bg-hover flex items-center justify-center">
                    <User className="w-8 h-8 text-text-muted" />
                  </div>
                )}

                {/* Rank badge */}
                <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-bg-primary/80 flex items-center justify-center">
                  <span className="text-xs font-bold text-accent-green">
                    {index + 1}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
              </div>

              <p className="font-medium text-text-primary truncate group-hover:text-accent-green transition-colors">
                {artist.name}
              </p>
              {artist.genres.length > 0 && (
                <p className="text-xs text-text-muted truncate">
                  {artist.genres.slice(0, 2).join(', ')}
                </p>
              )}
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
