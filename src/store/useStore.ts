import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type {
  CalendarEvent,
  InternshipApplication,
  InternshipPosting,
  ReflectionEntry,
  AppSettings,
  SpotifyTokens,
} from '../types';
import { getClassScheduleEvents } from '../data/seedClasses';

interface AppState {
  // Navigation
  activeView: 'dashboard' | 'calendar' | 'internships' | 'music' | 'reflections' | 'settings';
  setActiveView: (view: AppState['activeView']) => void;

  // Calendar
  events: CalendarEvent[];
  selectedDate: Date;
  calendarView: 'week' | 'month';
  addEvent: (event: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  setSelectedDate: (date: Date) => void;
  setCalendarView: (view: 'week' | 'month') => void;
  seedClassSchedule: () => void;
  resetClassSchedule: () => void;

  // Internships
  internships: InternshipApplication[];
  internshipPostings: InternshipPosting[];
  addInternship: (internship: Omit<InternshipApplication, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateInternship: (id: string, updates: Partial<InternshipApplication>) => void;
  deleteInternship: (id: string) => void;
  setInternshipPostings: (postings: InternshipPosting[]) => void;
  markPostingAsAdded: (id: string) => void;

  // Reflections
  reflections: ReflectionEntry[];
  addReflection: (reflection: Omit<ReflectionEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateReflection: (id: string, updates: Partial<ReflectionEntry>) => void;
  deleteReflection: (id: string) => void;

  // Spotify
  spotifyTokens: SpotifyTokens | null;
  setSpotifyTokens: (tokens: SpotifyTokens | null) => void;

  // Settings
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Navigation
      activeView: 'dashboard',
      setActiveView: (view) => set({ activeView: view }),

      // Calendar - seed with class schedule
      events: getClassScheduleEvents(),
      selectedDate: new Date(),
      calendarView: 'week',
      addEvent: (event) =>
        set((state) => ({
          events: [
            ...state.events,
            {
              ...event,
              id: uuidv4(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateEvent: (id, updates) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === id
              ? { ...event, ...updates, updatedAt: new Date().toISOString() }
              : event
          ),
        })),
      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setCalendarView: (view) => set({ calendarView: view }),
      seedClassSchedule: () =>
        set((state) => {
          // Only seed if no class events exist
          const hasClasses = state.events.some((e) => e.category === 'class');
          if (hasClasses) return state;
          return { events: [...state.events, ...getClassScheduleEvents()] };
        }),
      resetClassSchedule: () =>
        set((state) => {
          // Remove all class events and re-seed with fresh data
          const nonClassEvents = state.events.filter((e) => e.category !== 'class');
          return { events: [...nonClassEvents, ...getClassScheduleEvents()] };
        }),

      // Internships
      internships: [],
      internshipPostings: [],
      addInternship: (internship) =>
        set((state) => ({
          internships: [
            ...state.internships,
            {
              ...internship,
              id: uuidv4(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateInternship: (id, updates) =>
        set((state) => ({
          internships: state.internships.map((internship) =>
            internship.id === id
              ? { ...internship, ...updates, updatedAt: new Date().toISOString() }
              : internship
          ),
        })),
      deleteInternship: (id) =>
        set((state) => ({
          internships: state.internships.filter((internship) => internship.id !== id),
        })),
      setInternshipPostings: (postings) => set({ internshipPostings: postings }),
      markPostingAsAdded: (id) =>
        set((state) => ({
          internshipPostings: state.internshipPostings.map((posting) =>
            posting.id === id ? { ...posting, isNew: false } : posting
          ),
        })),

      // Reflections
      reflections: [],
      addReflection: (reflection) =>
        set((state) => ({
          reflections: [
            ...state.reflections,
            {
              ...reflection,
              id: uuidv4(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateReflection: (id, updates) =>
        set((state) => ({
          reflections: state.reflections.map((reflection) =>
            reflection.id === id
              ? { ...reflection, ...updates, updatedAt: new Date().toISOString() }
              : reflection
          ),
        })),
      deleteReflection: (id) =>
        set((state) => ({
          reflections: state.reflections.filter((reflection) => reflection.id !== id),
        })),

      // Spotify
      spotifyTokens: null,
      setSpotifyTokens: (tokens) => set({ spotifyTokens: tokens }),

      // Settings
      settings: {
        theme: 'dark',
        sidebarCollapsed: false,
      },
      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),
    }),
    {
      name: 'consistency-dashboard-storage',
      partialize: (state) => ({
        events: state.events,
        internships: state.internships,
        reflections: state.reflections,
        spotifyTokens: state.spotifyTokens,
        settings: state.settings,
      }),
    }
  )
);
