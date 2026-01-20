import { useState } from 'react';
import { Music, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent } from '../ui/Card';
import { initiateSpotifyAuth } from '../../services/spotify';
import { useStore } from '../../store/useStore';

export function SpotifyConnect() {
  const { settings, updateSettings } = useStore();
  const [clientId, setClientId] = useState(settings.spotifyClientId || '');
  const [showSetup, setShowSetup] = useState(!settings.spotifyClientId);

  const handleConnect = async () => {
    if (!clientId.trim()) return;

    updateSettings({ spotifyClientId: clientId });
    await initiateSpotifyAuth(clientId);
  };

  return (
    <Card variant="bordered" className="max-w-lg mx-auto">
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-accent-green/10 flex items-center justify-center mx-auto mb-4">
          <Music className="w-8 h-8 text-accent-green" />
        </div>

        <h2 className="text-xl font-semibold text-text-primary mb-2">
          Connect to Spotify
        </h2>
        <p className="text-text-secondary mb-6">
          View your top tracks, artists, and listening history.
        </p>

        {showSetup ? (
          <div className="space-y-4 text-left">
            <div className="bg-bg-secondary rounded-lg p-4 text-sm">
              <p className="font-medium text-text-primary mb-2">Setup Instructions:</p>
              <ol className="list-decimal list-inside space-y-1 text-text-secondary">
                <li>
                  Go to{' '}
                  <a
                    href="https://developer.spotify.com/dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-green hover:underline inline-flex items-center gap-1"
                  >
                    Spotify Developer Dashboard
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>Create a new app</li>
                <li>
                  Add <code className="bg-bg-card px-1 rounded">{window.location.origin}/callback</code> to Redirect URIs
                </li>
                <li>Copy your Client ID below</li>
              </ol>
            </div>

            <Input
              label="Spotify Client ID"
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              placeholder="Enter your Spotify Client ID"
            />

            <Button onClick={handleConnect} className="w-full" disabled={!clientId.trim()}>
              Connect with Spotify
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Button onClick={handleConnect} className="w-full">
              Connect with Spotify
            </Button>
            <button
              onClick={() => setShowSetup(true)}
              className="text-sm text-text-muted hover:text-text-secondary"
            >
              Need to update Client ID?
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
