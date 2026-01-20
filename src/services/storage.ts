const STORAGE_PREFIX = 'consistency-dashboard:';

export const STORAGE_KEYS = {
  EVENTS: `${STORAGE_PREFIX}events`,
  INTERNSHIPS: `${STORAGE_PREFIX}internships`,
  REFLECTIONS: `${STORAGE_PREFIX}reflections`,
  SPOTIFY_TOKEN: `${STORAGE_PREFIX}spotify-token`,
  GITHUB_CACHE: `${STORAGE_PREFIX}github-cache`,
  SETTINGS: `${STORAGE_PREFIX}settings`,
} as const;

export function getStorageItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch {
    return defaultValue;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function removeStorageItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Failed to remove from localStorage:', error);
  }
}

export function clearAllStorage(): void {
  Object.values(STORAGE_KEYS).forEach((key) => {
    removeStorageItem(key);
  });
}
