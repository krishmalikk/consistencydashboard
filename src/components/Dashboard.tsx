import { useMemo, useEffect } from 'react';
import { Calendar, Briefcase, BookOpen, Target, Clock, Flame, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { MiniCalendar } from './calendar';
import { formatDate, formatTime, isSameDay, parseISO, format } from '../utils/dateUtils';
import { STATUS_COLORS, STATUS_LABELS, TAG_COLORS, TAG_LABELS } from '../types';

export function Dashboard() {
  const { events, internships, reflections, setActiveView, seedClassSchedule } = useStore();

  const today = new Date();

  // Seed class schedule on first load if needed
  useEffect(() => {
    seedClassSchedule();
  }, [seedClassSchedule]);

  // Get upcoming events (next 7 days)
  const upcomingEvents = useMemo(() => {
    const weekFromNow = new Date();
    weekFromNow.setDate(weekFromNow.getDate() + 7);

    return events
      .filter((event) => {
        const eventDate = parseISO(event.startTime);
        return eventDate >= today && eventDate <= weekFromNow;
      })
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
      .slice(0, 5);
  }, [events]);

  // Get today's events
  const todayEvents = events.filter((event) =>
    isSameDay(parseISO(event.startTime), today)
  );

  // Internship stats
  const internshipStats = useMemo(() => {
    const total = internships.length;
    const applied = internships.filter((i) => i.status !== 'not_applied').length;
    const offers = internships.filter((i) => i.status === 'offer').length;
    const interviews = internships.filter((i) => i.status === 'interview').length;
    return { total, applied, offers, interviews };
  }, [internships]);

  // Recent reflections
  const recentReflections = useMemo(() => {
    return [...reflections]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);
  }, [reflections]);

  // Calculate streak (consecutive days with reflections)
  const streak = useMemo(() => {
    if (reflections.length === 0) return 0;
    const sortedDates = [...new Set(reflections.map((r) => r.date.split('T')[0]))]
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    let count = 0;
    const checkDate = new Date();
    for (const date of sortedDates) {
      const reflectionDate = new Date(date);
      const diff = Math.floor((checkDate.getTime() - reflectionDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diff <= 1) {
        count++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [reflections]);

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-green/20 via-accent-teal/10 to-transparent border border-accent-green/20 p-6">
        <div className="relative z-10">
          <p className="text-text-secondary text-sm font-medium uppercase tracking-wider mb-1">
            {format(today, 'EEEE, MMMM d')}
          </p>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Stay locked in, Krish.
          </h1>
          <p className="text-text-secondary">
            {todayEvents.length} {todayEvents.length === 1 ? 'class' : 'classes'} today &middot; {upcomingEvents.length} events this week
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 hover:border-accent-green/30 transition-colors cursor-pointer group" onClick={() => setActiveView('calendar')}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-green/10 flex items-center justify-center group-hover:bg-accent-green/20 transition-colors">
              <Calendar className="w-5 h-5 text-accent-green" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{todayEvents.length}</p>
              <p className="text-xs text-text-muted">Classes today</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:border-blue-500/30 transition-colors cursor-pointer group" onClick={() => setActiveView('internships')}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
              <Briefcase className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{internshipStats.applied}</p>
              <p className="text-xs text-text-muted">Applied</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:border-purple-500/30 transition-colors cursor-pointer group" onClick={() => setActiveView('internships')}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{internshipStats.interviews}</p>
              <p className="text-xs text-text-muted">Interviews</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:border-orange-500/30 transition-colors cursor-pointer group" onClick={() => setActiveView('reflections')}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
              <Flame className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{streak}</p>
              <p className="text-xs text-text-muted">Day streak</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar preview - takes 2 columns */}
        <div className="lg:col-span-2">
          <Card variant="bordered" className="h-full">
            <CardContent className="h-full">
              <MiniCalendar />
            </CardContent>
          </Card>
        </div>

        {/* Upcoming events sidebar */}
        <div>
          <Card variant="bordered" className="h-full">
            <CardHeader className="flex-row items-center justify-between pb-3">
              <CardTitle className="text-base">This Week</CardTitle>
              <button
                onClick={() => setActiveView('calendar')}
                className="text-xs text-text-muted hover:text-accent-green transition-colors flex items-center gap-1"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </CardHeader>
            <CardContent className="pt-0">
              {upcomingEvents.length === 0 ? (
                <div className="py-8 text-center text-text-muted">
                  <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No events this week</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.slice(0, 4).map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-3 p-2 rounded-lg hover:bg-bg-hover/50 transition-colors cursor-pointer"
                      onClick={() => setActiveView('calendar')}
                    >
                      <div
                        className="w-1 h-10 rounded-full flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: event.color }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {event.title.split(' - ')[0]}
                        </p>
                        <p className="text-xs text-text-muted">
                          {format(parseISO(event.startTime), 'EEE')} &middot; {formatTime(event.startTime)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Internship tracker */}
        <Card variant="bordered">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Internship Pipeline</CardTitle>
            <button
              onClick={() => setActiveView('internships')}
              className="text-xs text-text-muted hover:text-accent-green transition-colors flex items-center gap-1"
            >
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </CardHeader>
          <CardContent>
            {/* Progress bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-text-muted mb-2">
                <span>Progress</span>
                <span>{internshipStats.applied} / {internshipStats.total} applied</span>
              </div>
              <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent-green to-accent-teal rounded-full transition-all duration-500"
                  style={{
                    width: `${internshipStats.total ? (internshipStats.applied / internshipStats.total) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 py-3 border-y border-border">
              <div className="text-center">
                <p className="text-xl font-bold text-blue-400">{internshipStats.applied}</p>
                <p className="text-xs text-text-muted">Applied</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-purple-400">{internshipStats.interviews}</p>
                <p className="text-xs text-text-muted">Interviews</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-green-400">{internshipStats.offers}</p>
                <p className="text-xs text-text-muted">Offers</p>
              </div>
            </div>

            {/* Recent activity */}
            {internships.filter((i) => i.status !== 'not_applied').length > 0 && (
              <div className="mt-4 space-y-2">
                {internships
                  .filter((i) => i.status !== 'not_applied')
                  .slice(0, 2)
                  .map((internship) => (
                    <div
                      key={internship.id}
                      className="flex items-center justify-between p-3 bg-bg-secondary/50 rounded-lg"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {internship.company}
                        </p>
                        <p className="text-xs text-text-muted truncate">{internship.role}</p>
                      </div>
                      <Badge color={STATUS_COLORS[internship.status]} size="sm">
                        {STATUS_LABELS[internship.status]}
                      </Badge>
                    </div>
                  ))}
              </div>
            )}

            {internships.length === 0 && (
              <div className="py-4 text-center">
                <p className="text-sm text-text-muted">Start tracking your applications</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-accent-green"
                  onClick={() => setActiveView('internships')}
                >
                  Add internship
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent reflections */}
        <Card variant="bordered">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Reflections</CardTitle>
            <button
              onClick={() => setActiveView('reflections')}
              className="text-xs text-text-muted hover:text-accent-green transition-colors flex items-center gap-1"
            >
              Write <ArrowRight className="w-3 h-3" />
            </button>
          </CardHeader>
          <CardContent>
            {recentReflections.length === 0 ? (
              <div className="py-8 text-center">
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-text-muted opacity-50" />
                <p className="text-sm text-text-muted mb-3">
                  Document your journey
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-accent-green"
                  onClick={() => setActiveView('reflections')}
                >
                  Start writing
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentReflections.map((reflection) => (
                  <div
                    key={reflection.id}
                    className="p-3 bg-bg-secondary/50 rounded-lg hover:bg-bg-hover/50 transition-colors cursor-pointer"
                    onClick={() => setActiveView('reflections')}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-text-muted">
                        {formatDate(reflection.date)}
                      </p>
                      {reflection.tags.length > 0 && (
                        <Badge color={TAG_COLORS[reflection.tags[0]]} size="sm">
                          {TAG_LABELS[reflection.tags[0]]}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-text-secondary line-clamp-2">
                      {reflection.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
