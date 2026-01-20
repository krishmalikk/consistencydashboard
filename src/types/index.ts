export * from './calendar';
export * from './internship';
export * from './music';
export * from './reflection';

export interface AppSettings {
  theme: 'dark' | 'light';
  sidebarCollapsed: boolean;
  spotifyClientId?: string;
}
