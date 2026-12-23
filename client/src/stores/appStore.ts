import { create } from 'zustand';
import { dateKey, touchStreak } from '../lib/dates';
import {
  loadUserData,
  saveUserData,
  type Bookmark,
  type CalcHistoryEntry,
  type MasteryState,
  type MockExamResult,
  type PanelSchedule,
  type QuizAttempt,
  type RecentItem,
  type UserData,
} from '../lib/storage';
import {
  deleteSchedule,
  resetChecklist,
  toggleChecklistItem,
  upsertSchedule,
} from '../lib/toolbelt';

export interface ThemeOption {
  name: string;
  label: string;
  dark: boolean;
}

/** Themes offered in the chooser. panel-dark/panel-light are custom. */
export const THEMES: ThemeOption[] = [
  { name: 'panel-dark', label: 'Panel Dark', dark: true },
  { name: 'panel-light', label: 'Panel Light', dark: false },
  { name: 'dracula', label: 'Dracula', dark: true },
  { name: 'synthwave', label: 'Synthwave', dark: true },
  { name: 'forest', label: 'Forest', dark: true },
  { name: 'business', label: 'Business', dark: true },
  { name: 'retro', label: 'Retro', dark: false },
  { name: 'cupcake', label: 'Cupcake', dark: false },
];

export function isDarkTheme(name: string): boolean {
  return THEMES.find((t) => t.name === name)?.dark ?? true;
}

interface AppState {
  data: UserData;
  setTheme: (name: string) => void;
  /** Flip between the last-used dark and light themes. */
  toggleDarkLight: () => void;
  addRecent: (item: Omit<RecentItem, 'at'>) => void;
  replaceData: (data: UserData) => void;
  /** Persist a finished quiz/daily attempt and feed the streak. */
  recordAttempt: (attempt: QuizAttempt) => void;
  setFlashcardMastery: (cardId: string, state: MasteryState) => void;
  completeDailyDrill: (correct: number, total: number) => void;
  recordGameScore: (gameId: string, score: number, total: number) => void;
  toggleChecklistItem: (templateId: string, itemId: string) => void;
  resetChecklist: (templateId: string) => void;
  savePanelSchedule: (schedule: PanelSchedule) => void;
  deletePanelSchedule: (scheduleId: string) => void;
  toggleLotoStep: (stepId: string) => void;
  resetLoto: () => void;
  toggleBookmark: (bookmark: Omit<Bookmark, 'at'>) => void;
  saveCalcHistory: (entry: Omit<CalcHistoryEntry, 'id' | 'at'>) => void;
  deleteCalcHistory: (id: string) => void;
  recordMockExam: (result: MockExamResult) => void;
}

function applyTheme(name: string) {
  document.documentElement.setAttribute('data-theme', name);
}

export const useAppStore = create<AppState>((set, get) => {
  const initial = loadUserData();
  applyTheme(initial.settings.theme);
  return {
    data: initial,

    setTheme: (name) => {
      const data = structuredClone(get().data);
      data.settings.theme = name;
      if (isDarkTheme(name)) data.settings.lastDarkTheme = name;
      else data.settings.lastLightTheme = name;
      applyTheme(name);
      saveUserData(data);
      set({ data });
    },

    toggleDarkLight: () => {
      const { settings } = get().data;
      const next = isDarkTheme(settings.theme)
        ? settings.lastLightTheme
        : settings.lastDarkTheme;
      get().setTheme(next);
    },

    addRecent: (item) => {
      const data = structuredClone(get().data);
      data.recents = [
        { ...item, at: Date.now() },
        ...data.recents.filter((r) => r.path !== item.path),
      ].slice(0, 8);
      saveUserData(data);
      set({ data });
    },

    replaceData: (data) => {
      applyTheme(data.settings.theme);
      saveUserData(data);
      set({ data });
    },

    recordAttempt: (attempt) => {
      const data = structuredClone(get().data);
      data.progress.quizAttempts = [attempt, ...data.progress.quizAttempts].slice(0, 100);
      data.progress.streak = touchStreak(data.progress.streak);
      saveUserData(data);
      set({ data });
    },

    setFlashcardMastery: (cardId, state) => {
      const data = structuredClone(get().data);
      data.progress.flashcardMastery[cardId] = state;
      data.progress.streak = touchStreak(data.progress.streak);
      saveUserData(data);
      set({ data });
    },

    completeDailyDrill: (correct, total) => {
      const data = structuredClone(get().data);
      data.progress.dailyDrill = { date: dateKey(), correct, total };
      data.progress.streak = touchStreak(data.progress.streak);
      saveUserData(data);
      set({ data });
    },

    recordGameScore: (gameId, score, total) => {
      const data = structuredClone(get().data);
      const prev = data.progress.gameBests[gameId];
      if (!prev || score > prev.score) {
        data.progress.gameBests[gameId] = { score, total, at: Date.now() };
      }
      data.progress.streak = touchStreak(data.progress.streak);
      saveUserData(data);
      set({ data });
    },

    toggleChecklistItem: (templateId, itemId) => {
      const data = structuredClone(get().data);
      data.toolbelt = toggleChecklistItem(data.toolbelt, templateId, itemId);
      saveUserData(data);
      set({ data });
    },

    resetChecklist: (templateId) => {
      const data = structuredClone(get().data);
      data.toolbelt = resetChecklist(data.toolbelt, templateId);
      saveUserData(data);
      set({ data });
    },

    savePanelSchedule: (schedule) => {
      const data = structuredClone(get().data);
      data.toolbelt = upsertSchedule(data.toolbelt, schedule);
      saveUserData(data);
      set({ data });
    },

    deletePanelSchedule: (scheduleId) => {
      const data = structuredClone(get().data);
      data.toolbelt = deleteSchedule(data.toolbelt, scheduleId);
      saveUserData(data);
      set({ data });
    },

    toggleLotoStep: (stepId) => {
      const data = structuredClone(get().data);
      data.lotoDone = { ...data.lotoDone, [stepId]: !data.lotoDone[stepId] };
      saveUserData(data);
      set({ data });
    },

    resetLoto: () => {
      const data = structuredClone(get().data);
      data.lotoDone = {};
      saveUserData(data);
      set({ data });
    },

    toggleBookmark: (bookmark) => {
      const data = structuredClone(get().data);
      const exists = data.bookmarks.some((b) => b.kind === bookmark.kind && b.id === bookmark.id);
      data.bookmarks = exists
        ? data.bookmarks.filter((b) => !(b.kind === bookmark.kind && b.id === bookmark.id))
        : [{ ...bookmark, at: Date.now() }, ...data.bookmarks].slice(0, 100);
      saveUserData(data);
      set({ data });
    },

    saveCalcHistory: (entry) => {
      const data = structuredClone(get().data);
      data.calcHistory = [
        { ...entry, id: `calc-${Date.now().toString(36)}`, at: Date.now() },
        ...data.calcHistory,
      ].slice(0, 40);
      saveUserData(data);
      set({ data });
    },

    deleteCalcHistory: (id) => {
      const data = structuredClone(get().data);
      data.calcHistory = data.calcHistory.filter((e) => e.id !== id);
      saveUserData(data);
      set({ data });
    },

    recordMockExam: (result) => {
      const data = structuredClone(get().data);
      data.progress.mockExams = [result, ...data.progress.mockExams].slice(0, 50);
      data.progress.quizAttempts = [
        {
          at: result.at,
          mode: 'mock' as const,
          correct: result.correct,
          total: result.total,
          byTopic: result.byTopic,
        },
        ...data.progress.quizAttempts,
      ].slice(0, 100);
      data.progress.streak = touchStreak(data.progress.streak);
      saveUserData(data);
      set({ data });
    },
  };
});
