/**
 * Versioned localStorage repository. All user data lives in one document
 * so export/import is a single JSON file. Bump SCHEMA_VERSION and add a
 * migration when the shape changes.
 *
 * v1 (Phase 1): settings + recents.
 * v2 (Phase 2): + progress (quiz attempts, flashcard mastery, streak,
 * daily drill, game bests). Migration is additive — v1 data survives.
 * v3 (Phase 3): + toolbelt (checklist check state, panel schedules).
 * Additive again — v1/v2 data survives.
 * v4 (polish): + lotoDone (Grounded lockout/tagout checklist).
 * Additive — v3 data without lotoDone loads as an empty checklist.
 * v5 (features): + bookmarks, calculator history, mock exam results.
 * Additive — v4 data without those fields loads empty lists.
 */

export const STORAGE_KEY = 'power-panel:user-data';
export const SCHEMA_VERSION = 5;

export interface RecentItem {
  kind: 'article' | 'calculator' | 'term' | 'section' | 'procedure' | 'diagram' | 'tree' | 'checklist';
  id: string;
  title: string;
  path: string;
  at: number; // epoch ms
}

export interface QuizAttempt {
  at: number; // epoch ms
  mode: 'topic' | 'timed' | 'daily' | 'mixed' | 'mock';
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
  mockExams: MockExamResult[];
}

export interface MockExamResult {
  at: number;
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
  durationSec: number;
  byTopic: Record<string, { correct: number; total: number }>;
}

export type BookmarkKind = 'article' | 'term' | 'table' | 'procedure';

export interface Bookmark {
  kind: BookmarkKind;
  id: string;
  title: string;
  path: string;
  at: number;
}

export interface CalcHistoryEntry {
  id: string;
  calculatorId: string;
  label: string;
  inputs: Record<string, string>;
  summary: string;
  at: number;
}

export interface PanelCircuit {
  id: string;
  /** Circuit number as written on the panel directory, e.g. "12" or "12A". */
  number: string;
  description: string;
  breakerAmps: number | null;
  loadWatts: number | null;
  notes?: string;
}

export interface PanelSchedule {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  circuits: PanelCircuit[];
}

export interface ToolbeltData {
  /** templateId -> itemId -> checked */
  checklistState: Record<string, Record<string, boolean>>;
  panelSchedules: PanelSchedule[];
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
  toolbelt: ToolbeltData;
  /** Grounded LOTO checklist: stepId -> checked. */
  lotoDone: Record<string, boolean>;
  bookmarks: Bookmark[];
  calcHistory: CalcHistoryEntry[];
}

export const DEFAULT_PROGRESS: ProgressData = {
  quizAttempts: [],
  flashcardMastery: {},
  streak: { current: 0, longest: 0, lastActiveDate: null },
  dailyDrill: { date: null, correct: 0, total: 0 },
  gameBests: {},
  mockExams: [],
};

export const DEFAULT_TOOLBELT: ToolbeltData = {
  checklistState: {},
  panelSchedules: [],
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
  toolbelt: structuredClone(DEFAULT_TOOLBELT),
  lotoDone: {},
  bookmarks: [],
  calcHistory: [],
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
    mockExams: Array.isArray(p.mockExams) ? p.mockExams.slice(0, 50) : [],
  };
}

function migrateBookmarks(raw: unknown): Bookmark[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((b): b is Bookmark => !!b && typeof b === 'object' && typeof (b as Bookmark).id === 'string')
    .map((b) => ({
      kind: b.kind,
      id: b.id,
      title: typeof b.title === 'string' ? b.title : b.id,
      path: typeof b.path === 'string' ? b.path : '/',
      at: typeof b.at === 'number' ? b.at : Date.now(),
    }))
    .slice(0, 100);
}

function migrateCalcHistory(raw: unknown): CalcHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((e): e is CalcHistoryEntry => !!e && typeof e === 'object' && typeof (e as CalcHistoryEntry).id === 'string')
    .map((e) => ({
      id: e.id,
      calculatorId: typeof e.calculatorId === 'string' ? e.calculatorId : '',
      label: typeof e.label === 'string' ? e.label : 'Saved calculation',
      inputs: e.inputs && typeof e.inputs === 'object' ? e.inputs : {},
      summary: typeof e.summary === 'string' ? e.summary : '',
      at: typeof e.at === 'number' ? e.at : Date.now(),
    }))
    .slice(0, 40);
}

function migrateToolbelt(raw: unknown): ToolbeltData {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_TOOLBELT);
  const t = raw as Partial<ToolbeltData>;
  const checklistState: ToolbeltData['checklistState'] = {};
  if (t.checklistState && typeof t.checklistState === 'object') {
    for (const [templateId, items] of Object.entries(t.checklistState)) {
      if (items && typeof items === 'object') {
        checklistState[templateId] = Object.fromEntries(
          Object.entries(items).filter(([, v]) => typeof v === 'boolean'),
        );
      }
    }
  }
  const panelSchedules = Array.isArray(t.panelSchedules)
    ? t.panelSchedules
        .filter((s): s is PanelSchedule => !!s && typeof s === 'object' && typeof s.id === 'string')
        .map((s) => ({
          id: s.id,
          name: typeof s.name === 'string' ? s.name : 'Panel schedule',
          createdAt: typeof s.createdAt === 'number' ? s.createdAt : Date.now(),
          updatedAt: typeof s.updatedAt === 'number' ? s.updatedAt : Date.now(),
          circuits: Array.isArray(s.circuits)
            ? s.circuits
                .filter((c) => !!c && typeof c === 'object' && typeof c.id === 'string')
                .map((c) => ({
                  id: c.id,
                  number: typeof c.number === 'string' ? c.number : '',
                  description: typeof c.description === 'string' ? c.description : '',
                  breakerAmps: typeof c.breakerAmps === 'number' ? c.breakerAmps : null,
                  loadWatts: typeof c.loadWatts === 'number' ? c.loadWatts : null,
                  notes: typeof c.notes === 'string' ? c.notes : undefined,
                }))
            : [],
        }))
    : [];
  return { checklistState, panelSchedules };
}

function migrateLotoDone(raw: unknown): Record<string, boolean> {
  if (!raw || typeof raw !== 'object') return {};
  return Object.fromEntries(
    Object.entries(raw as Record<string, unknown>).filter(([, v]) => typeof v === 'boolean'),
  ) as Record<string, boolean>;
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
    toolbelt: migrateToolbelt(data.toolbelt),
    lotoDone: migrateLotoDone(data.lotoDone),
    bookmarks: migrateBookmarks(data.bookmarks),
    calcHistory: migrateCalcHistory(data.calcHistory),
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
