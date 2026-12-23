import { describe, expect, it } from 'vitest';
import {
  DEFAULT_USER_DATA,
  exportUserData,
  importUserData,
} from './storage';

describe('user data export/import', () => {
  it('round-trips', () => {
    const data = structuredClone(DEFAULT_USER_DATA);
    data.settings.theme = 'dracula';
    data.recents = [
      { kind: 'article', id: 'x', title: 'X', path: '/ohmbook/x', at: 1 },
    ];
    const restored = importUserData(exportUserData(data));
    expect(restored.settings.theme).toBe('dracula');
    expect(restored.recents).toHaveLength(1);
    expect(restored.schemaVersion).toBe(DEFAULT_USER_DATA.schemaVersion);
  });

  it('rejects foreign files', () => {
    expect(() => importUserData('{"app":"other","data":{}}')).toThrow();
    expect(() => importUserData('not json')).toThrow();
  });

  it('fills defaults for partial data (migration safety)', () => {
    const restored = importUserData(
      JSON.stringify({ app: 'daves-power-panel', data: { settings: { theme: 'retro' } } }),
    );
    expect(restored.settings.theme).toBe('retro');
    expect(restored.settings.lastDarkTheme).toBe('panel-dark');
    expect(restored.recents).toEqual([]);
  });
});
