import { useState, useEffect, useCallback } from 'react';
import { LogOut, RefreshCw } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { SpotifyConnect } from './SpotifyConnect';
import { TopSongs } from './TopSongs';
import { TopArtists } from './TopArtists';
import { ListeningTimeline } from './ListeningTimeline';
import {
  getTopTracks,
  getTopArtists,
  getRecentlyPlayed,
  isTokenExpired,
  refreshSpotifyToken,
  handleSpotifyCallback,
} from '../../services/spotify';
import type { SpotifyTrack, SpotifyArtist, TimeRange } from '../../types';
import { TIME_RANGE_LABELS } from '../../types';

export function MusicDashboard() {
  const { spotifyTokens, setSpotifyTokens } = useStore();
  const [timeRange, setTimeRange] = useState<TimeRange>('medium_term');
  const [topTracks, setTopTracks] = useState<SpotifyTrack[]>([]);
  const [topArtists, setTopArtists] = useState<SpotifyArtist[]>([]);
  const [recentPlays, setRecentPlays] = useState<{ track: SpotifyTrack; playedAt: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handle OAuth callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code && !spotifyTokens) {
      handleSpotifyCallback(code)
        .then((tokens) => {
          setSpotifyTokens(tokens);
          // Clean up URL
          window.history.replaceState({}, document.title, window.location.pathname);
        })
        .catch((err) => {
          setError('Failed to connect to Spotify');
          console.error(err);
        });
    }
  }, [setSpotifyTokens, spotifyTokens]);

  const getValidToken = useCallback(async (): Promise<string | null> => {
    if (!spotifyTokens) return null;

    if (isTokenExpired(spotifyTokens)) {
      if (spotifyTokens.refreshToken) {
        try {
          const newTokens = await refreshSpotifyToken(spotifyTokens.refreshToken);
          setSpotifyTokens(newTokens);
          return newTokens.accessToken;
        } catch {
          setSpotifyTokens(null);
          return null;
        }
      }
      setSpotifyTokens(null);
      return null;
    }

    return spotifyTokens.accessToken;
  }, [spotifyTokens, setSpotifyTokens]);

  const loadData = useCallback(async () => {
    const token = await getValidToken();
    if (!token) return;

    setIsLoading(true);
    setError(null);

    try {
      const [tracks, artists, recent] = await Promise.all([
        getTopTracks(token, timeRange, 10),
        getTopArtists(token, timeRange, 6),
        getRecentlyPlayed(token, 50),
      ]);

      setTopTracks(tracks);
      setTopArtists(artists);
      setRecentPlays(recent);
    } catch (err) {
      setError('Failed to load Spotify data');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [getValidToken, timeRange]);

  useEffect(() => {
    if (spotifyTokens) {
      loadData();
    }
  }, [spotifyTokens, timeRange, loadData]);

  const handleDisconnect = () => {
    setSpotifyTokens(null);
    setTopTracks([]);
    setTopArtists([]);
    setRecentPlays([]);
  };

  if (!spotifyTokens) {
    return <SpotifyConnect />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Time range selector */}
          <div className="flex bg-bg-secondary rounded-lg p-1">
            {(Object.entries(TIME_RANGE_LABELS) as [TimeRange, string][]).map(
              ([value, label]) => (
                <button
                  key={value}
                  onClick={() => setTimeRange(value)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    timeRange === value
                      ? 'bg-accent-green text-bg-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {label}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={loadData} disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleDisconnect}>
            <LogOut className="w-4 h-4 mr-2" />
            Disconnect
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopSongs tracks={topTracks} isLoading={isLoading} />
        <TopArtists artists={topArtists} isLoading={isLoading} />
      </div>

      <ListeningTimeline recentPlays={recentPlays} isLoading={isLoading} />
    </div>
  );
}
