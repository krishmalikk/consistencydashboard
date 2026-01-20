import { Download, Upload, Trash2, Moon, Sun, RefreshCw } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Input } from './ui/Input';

export function Settings() {
  const { settings, updateSettings, events, internships, reflections, resetClassSchedule } = useStore();

  const handleExportData = () => {
    const data = {
      events,
      internships,
      reflections,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consistency-dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        // Here you would import the data - for now just log it
        console.log('Imported data:', data);
        alert('Import functionality coming soon!');
      } catch (err) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary">Theme</p>
              <p className="text-sm text-text-muted">
                Choose your preferred theme
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={settings.theme === 'dark' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => updateSettings({ theme: 'dark' })}
              >
                <Moon className="w-4 h-4 mr-2" />
                Dark
              </Button>
              <Button
                variant={settings.theme === 'light' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => updateSettings({ theme: 'light' })}
                disabled
              >
                <Sun className="w-4 h-4 mr-2" />
                Light
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Class Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary">Reset Class Schedule</p>
              <p className="text-sm text-text-muted">
                Reload your Spring 2026 classes from scratch
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                resetClassSchedule();
                alert('Class schedule has been reset!');
              }}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset Classes
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Spotify Integration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Spotify Client ID"
            value={settings.spotifyClientId || ''}
            onChange={(e) => updateSettings({ spotifyClientId: e.target.value })}
            placeholder="Enter your Spotify Client ID"
          />
          <p className="text-sm text-text-muted">
            Get your Client ID from the{' '}
            <a
              href="https://developer.spotify.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-green hover:underline"
            >
              Spotify Developer Dashboard
            </a>
          </p>
        </CardContent>
      </Card>

      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary">Export Data</p>
              <p className="text-sm text-text-muted">
                Download all your data as JSON
              </p>
            </div>
            <Button variant="secondary" onClick={handleExportData}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary">Import Data</p>
              <p className="text-sm text-text-muted">
                Restore from a previous export
              </p>
            </div>
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
              />
              <span className="inline-flex items-center justify-center font-medium rounded-lg px-4 py-2 text-sm bg-bg-card text-text-primary border border-border hover:bg-bg-hover transition-colors">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </span>
            </label>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-red-400">Clear All Data</p>
                <p className="text-sm text-text-muted">
                  Permanently delete all your data
                </p>
              </div>
              <Button
                variant="danger"
                onClick={() => {
                  if (
                    confirm(
                      'Are you sure? This will permanently delete all your events, internships, and reflections.'
                    )
                  ) {
                    localStorage.clear();
                    window.location.reload();
                  }
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-bg-secondary rounded-lg">
              <p className="text-2xl font-bold text-accent-green">{events.length}</p>
              <p className="text-sm text-text-muted">Events</p>
            </div>
            <div className="p-4 bg-bg-secondary rounded-lg">
              <p className="text-2xl font-bold text-accent-teal">{internships.length}</p>
              <p className="text-sm text-text-muted">Internships</p>
            </div>
            <div className="p-4 bg-bg-secondary rounded-lg">
              <p className="text-2xl font-bold text-purple-400">{reflections.length}</p>
              <p className="text-sm text-text-muted">Reflections</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
