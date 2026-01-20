import type { SpotifyTrack, SpotifyArtist, SpotifyTokens, TimeRange } from '../types';

const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_API_URL = 'https://api.spotify.com/v1';

const REDIRECT_URI = window.location.origin + '/callback';
const SCOPES = ['user-top-read', 'user-read-recently-played'].join(' ');

// PKCE helpers
function generateRandomString(length: number): string {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const values = crypto.getRandomValues(new Uint8Array(length));
  return values.reduce((acc, x) => acc + possible[x % possible.length], '');
}

async function sha256(plain: string): Promise<ArrayBuffer> {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return window.crypto.subtle.digest('SHA-256', data);
}

function base64encode(input: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export async function initiateSpotifyAuth(clientId: string): Promise<void> {
  const codeVerifier = generateRandomString(64);
  const hashed = await sha256(codeVerifier);
  const codeChallenge = base64encode(hashed);

  // Store code verifier for token exchange
  localStorage.setItem('spotify_code_verifier', codeVerifier);
  localStorage.setItem('spotify_client_id', clientId);

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    code_challenge_method: 'S256',
    code_challenge: codeChallenge,
  });

  window.location.href = `${SPOTIFY_AUTH_URL}?${params.toString()}`;
}

export async function handleSpotifyCallback(code: string): Promise<SpotifyTokens> {
  const codeVerifier = localStorage.getItem('spotify_code_verifier');
  const clientId = localStorage.getItem('spotify_client_id');

  if (!codeVerifier || !clientId) {
    throw new Error('Missing auth state');
  }

  const response = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientId,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: codeVerifier,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to exchange code for token');
  }

  const data = await response.json();

  // Clean up
  localStorage.removeItem('spotify_code_verifier');

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
}

export async function refreshSpotifyToken(refreshToken: string): Promise<SpotifyTokens> {
  const clientId = localStorage.getItem('spotify_client_id');

  if (!clientId) {
    throw new Error('Missing client ID');
  }

  const response = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientId,
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to refresh token');
  }

  const data = await response.json();

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token || refreshToken,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
}

async function spotifyFetch<T>(
  endpoint: string,
  accessToken: string
): Promise<T> {
  const response = await fetch(`${SPOTIFY_API_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.status}`);
  }

  return response.json();
}

export async function getTopTracks(
  accessToken: string,
  timeRange: TimeRange = 'medium_term',
  limit: number = 10
): Promise<SpotifyTrack[]> {
  const data = await spotifyFetch<{ items: any[] }>(
    `/me/top/tracks?time_range=${timeRange}&limit=${limit}`,
    accessToken
  );

  return data.items.map((track) => ({
    id: track.id,
    name: track.name,
    artist: track.artists.map((a: any) => a.name).join(', '),
    artistId: track.artists[0]?.id || '',
    albumName: track.album.name,
    albumArt: track.album.images[0]?.url || '',
    duration: track.duration_ms,
    previewUrl: track.preview_url,
    externalUrl: track.external_urls.spotify,
  }));
}

export async function getTopArtists(
  accessToken: string,
  timeRange: TimeRange = 'medium_term',
  limit: number = 10
): Promise<SpotifyArtist[]> {
  const data = await spotifyFetch<{ items: any[] }>(
    `/me/top/artists?time_range=${timeRange}&limit=${limit}`,
    accessToken
  );

  return data.items.map((artist) => ({
    id: artist.id,
    name: artist.name,
    image: artist.images[0]?.url || '',
    genres: artist.genres,
    followers: artist.followers.total,
    externalUrl: artist.external_urls.spotify,
  }));
}

export async function getRecentlyPlayed(
  accessToken: string,
  limit: number = 50
): Promise<{ track: SpotifyTrack; playedAt: string }[]> {
  const data = await spotifyFetch<{ items: any[] }>(
    `/me/player/recently-played?limit=${limit}`,
    accessToken
  );

  return data.items.map((item) => ({
    track: {
      id: item.track.id,
      name: item.track.name,
      artist: item.track.artists.map((a: any) => a.name).join(', '),
      artistId: item.track.artists[0]?.id || '',
      albumName: item.track.album.name,
      albumArt: item.track.album.images[0]?.url || '',
      duration: item.track.duration_ms,
      previewUrl: item.track.preview_url,
      externalUrl: item.track.external_urls.spotify,
    },
    playedAt: item.played_at,
  }));
}

export function isTokenExpired(tokens: SpotifyTokens): boolean {
  return Date.now() >= tokens.expiresAt - 60000; // 1 minute buffer
}
