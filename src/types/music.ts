export interface SpotifyTrack {
  id: string;
  name: string;
  artist: string;
  artistId: string;
  albumName: string;
  albumArt: string;
  duration: number; // in ms
  previewUrl?: string;
  externalUrl: string;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  image: string;
  genres: string[];
  followers: number;
  externalUrl: string;
}

export interface ListeningData {
  date: string;
  minutesListened: number;
  trackCount: number;
  topTrack?: SpotifyTrack;
}

export interface SpotifyTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
}

export type TimeRange = 'short_term' | 'medium_term' | 'long_term';

export const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  short_term: 'Last 4 Weeks',
  medium_term: 'Last 6 Months',
  long_term: 'All Time',
};
