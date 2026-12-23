import { create } from 'zustand';
import {
  loadUserData,
  saveUserData,
  type RecentItem,
  type UserData,
} from '../lib/storage';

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
  };
});
