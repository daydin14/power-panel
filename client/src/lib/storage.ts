/**
 * Versioned localStorage repository. All user data lives in one document
 * so export/import is a single JSON file. Bump SCHEMA_VERSION and add a
 * migration when the shape changes.
 */

export const STORAGE_KEY = 'power-panel:user-data';
export const SCHEMA_VERSION = 1;

export interface RecentItem {
  kind: 'article' | 'calculator' | 'term' | 'section';
  id: string;
  title: string;
  path: string;
  at: number; // epoch ms
}

export interface UserData {
  schemaVersion: number;
  settings: {
    theme: string;
    /** Last chosen dark theme, restored by the light/dark toggle. */
    lastDarkTheme: string;
    /** Last chosen light theme, restored by the light/dark toggle. */
    lastLightTheme: string;
  };
  recents: RecentItem[];
  // Future phases add: quiz history, flashcard mastery, checklists.
}

export const DEFAULT_USER_DATA: UserData = {
  schemaVersion: SCHEMA_VERSION,
  settings: {
    theme: 'panel-dark',
    lastDarkTheme: 'panel-dark',
    lastLightTheme: 'panel-light',
  },
  recents: [],
};

function migrate(raw: unknown): UserData {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_USER_DATA);
  const data = raw as Partial<UserData>;
  // v1 is the first schema; future migrations chain from here.
  return {
    schemaVersion: SCHEMA_VERSION,
    settings: { ...DEFAULT_USER_DATA.settings, ...(data.settings ?? {}) },
    recents: Array.isArray(data.recents) ? data.recents.slice(0, 20) : [],
  };
}

export function loadUserData(): UserData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_USER_DATA);
    return migrate(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_USER_DATA);
  }
}

export function saveUserData(data: UserData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full/blocked: app keeps working in-memory.
  }
}

export function exportUserData(data: UserData): string {
  return JSON.stringify(
    { app: 'daves-power-panel', exportedAt: new Date().toISOString(), data },
    null,
    2,
  );
}

export function importUserData(json: string): UserData {
  const parsed = JSON.parse(json) as { app?: string; data?: unknown };
  if (parsed.app !== 'daves-power-panel' || !parsed.data) {
    throw new Error('That file is not a Dave\'s Power Panel export.');
  }
  return migrate(parsed.data);
}
