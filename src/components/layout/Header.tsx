import { Bell, Search, Command } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';

const viewTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  calendar: 'Calendar',
  internships: 'Internship Hub',
  music: 'Music',
  reflections: 'Reflections',
  settings: 'Settings',
};

const viewSubtitles: Record<string, string> = {
  dashboard: 'Your command center',
  calendar: 'Manage your schedule',
  internships: 'Track applications',
  music: 'Your listening stats',
  reflections: 'Document your journey',
  settings: 'Customize your experience',
};

export function Header() {
  const { activeView } = useStore();

  return (
    <header className="h-16 bg-bg-secondary/80 backdrop-blur-sm border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        <h1 className="text-lg font-semibold text-text-primary">
          {viewTitles[activeView]}
        </h1>
        <p className="text-xs text-text-muted">
          {viewSubtitles[activeView]}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="w-52 pl-9 pr-4 py-2 bg-bg-card/50 border border-border rounded-lg text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent-green/50 focus:border-accent-green/50 transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-text-muted">
            <Command className="w-3 h-3" />
            <span className="text-xs">K</span>
          </div>
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative p-2 hover:bg-bg-hover">
          <Bell className="w-5 h-5 text-text-secondary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-green rounded-full animate-pulse" />
        </Button>

        {/* User Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-green to-accent-teal flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-bg-primary font-semibold text-sm">K</span>
        </div>
      </div>
    </header>
  );
}
