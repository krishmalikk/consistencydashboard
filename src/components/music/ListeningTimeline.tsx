import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { SpotifyTrack } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { format, parseISO } from '../../utils/dateUtils';

interface RecentPlay {
  track: SpotifyTrack;
  playedAt: string;
}

interface ListeningTimelineProps {
  recentPlays: RecentPlay[];
  isLoading?: boolean;
}

export function ListeningTimeline({ recentPlays, isLoading }: ListeningTimelineProps) {
  const chartData = useMemo(() => {
    const dayMap = new Map<string, { count: number; minutes: number }>();

    // Get last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = format(date, 'yyyy-MM-dd');
      dayMap.set(key, { count: 0, minutes: 0 });
    }

    // Aggregate plays by day
    recentPlays.forEach((play) => {
      const date = format(parseISO(play.playedAt), 'yyyy-MM-dd');
      if (dayMap.has(date)) {
        const current = dayMap.get(date)!;
        current.count += 1;
        current.minutes += Math.round(play.track.duration / 60000);
      }
    });

    return Array.from(dayMap.entries()).map(([date, data]) => ({
      date,
      day: format(parseISO(date), 'EEE'),
      tracks: data.count,
      minutes: data.minutes,
    }));
  }, [recentPlays]);

  const totalMinutes = chartData.reduce((sum, d) => sum + d.minutes, 0);
  const totalTracks = chartData.reduce((sum, d) => sum + d.tracks, 0);

  if (isLoading) {
    return (
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Listening Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 bg-bg-hover rounded animate-pulse" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="bordered">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Listening Activity</CardTitle>
        <div className="flex gap-4 text-sm">
          <span className="text-text-muted">
            <span className="text-accent-green font-medium">{totalTracks}</span> tracks
          </span>
          <span className="text-text-muted">
            <span className="text-accent-teal font-medium">{totalMinutes}</span> min
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0a0a0', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0a0a0', fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(126, 217, 87, 0.1)' }}
                contentStyle={{
                  backgroundColor: '#242424',
                  border: '1px solid #333333',
                  borderRadius: '8px',
                  color: '#ffffff',
                }}
                labelFormatter={(label) => `${label}`}
                formatter={(value, name) => [
                  name === 'tracks' ? `${value} tracks` : `${value} min`,
                  name === 'tracks' ? 'Tracks' : 'Duration',
                ]}
              />
              <Bar dataKey="minutes" fill="#4ecdc4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
