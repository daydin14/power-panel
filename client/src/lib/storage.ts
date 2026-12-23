/**
 * Versioned localStorage repository. All user data lives in one document
 * so export/import is a single JSON file. Bump SCHEMA_VERSION and add a
 * migration when the shape changes.
 *
 * v1 (Phase 1): settings + recents.
 * v2 (Phase 2): + progress (quiz attempts, flashcard mastery, streak,
 * daily drill, game bests). Migration is additive — v1 data survives.
 */

export const STORAGE_KEY = 'power-panel:user-data';
export const SCHEMA_VERSION = 2;

export interface RecentItem {
  kind: 'article' | 'calculator' | 'term' | 'section';
  id: string;
  title: string;
  path: string;
  at: number; // epoch ms
}

export interface QuizAttempt {
  at: number; // epoch ms
  mode: 'topic' | 'timed' | 'daily' | 'mixed';
  topic?: string;
  correct: number;
  total: number;
  /** Per-topic breakdown for the accuracy dashboard. */
  byTopic: Record<string, { correct: number; total: number }>;
}

export type MasteryState = 'known' | 'learning';

export interface ProgressData {
  quizAttempts: QuizAttempt[]; // newest first, capped
  flashcardMastery: Record<string, MasteryState>;
  streak: {
    current: number;
    longest: number;
    /** Local date key (YYYY-MM-DD) of last study activity. */
    lastActiveDate: string | null;
  };
  dailyDrill: {
    /** Local date key the drill was last completed. */
    date: string | null;
    correct: number;
    total: number;
  };
  gameBests: Record<string, { score: number; total: number; at: number }>;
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
  progress: ProgressData;
}

export const DEFAULT_PROGRESS: ProgressData = {
  quizAttempts: [],
  flashcardMastery: {},
  streak: { current: 0, longest: 0, lastActiveDate: null },
  dailyDrill: { date: null, correct: 0, total: 0 },
  gameBests: {},
};

export const DEFAULT_USER_DATA: UserData = {
  schemaVersion: SCHEMA_VERSION,
  settings: {
    theme: 'panel-dark',
    lastDarkTheme: 'panel-dark',
    lastLightTheme: 'panel-light',
  },
  recents: [],
  progress: structuredClone(DEFAULT_PROGRESS),
};

function migrateProgress(raw: unknown): ProgressData {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_PROGRESS);
  const p = raw as Partial<ProgressData>;
  return {
    quizAttempts: Array.isArray(p.quizAttempts) ? p.quizAttempts.slice(0, 100) : [],
    flashcardMastery:
      p.flashcardMastery && typeof p.flashcardMastery === 'object'
        ? p.flashcardMastery
        : {},
    streak: { ...DEFAULT_PROGRESS.streak, ...(p.streak ?? {}) },
    dailyDrill: { ...DEFAULT_PROGRESS.dailyDrill, ...(p.dailyDrill ?? {}) },
    gameBests:
      p.gameBests && typeof p.gameBests === 'object' ? p.gameBests : {},
  };
}

function migrate(raw: unknown): UserData {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_USER_DATA);
  const data = raw as Partial<UserData> & { schemaVersion?: number };
  // v1 -> v2: progress block added; settings/recents carried over as-is.
  // Unknown/future fields are dropped rather than trusted.
  return {
    schemaVersion: SCHEMA_VERSION,
    settings: { ...DEFAULT_USER_DATA.settings, ...(data.settings ?? {}) },
    recents: Array.isArray(data.recents) ? data.recents.slice(0, 20) : [],
    progress: migrateProgress(data.progress),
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
    throw new Error("That file is not a Dave's Power Panel export.");
  }
  return migrate(parsed.data);
}
