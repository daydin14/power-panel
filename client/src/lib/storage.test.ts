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

  it('migrates v1 data (Phase 1) to v3 without losing settings/recents', () => {
    const v1 = {
      app: 'daves-power-panel',
      data: {
        schemaVersion: 1,
        settings: { theme: 'synthwave', lastDarkTheme: 'synthwave', lastLightTheme: 'retro' },
        recents: [{ kind: 'calculator', id: 'voltage-drop', title: 'Voltage Drop', path: '/load-calc/voltage-drop', at: 5 }],
      },
    };
    const restored = importUserData(JSON.stringify(v1));
    expect(restored.schemaVersion).toBe(3);
    expect(restored.settings.theme).toBe('synthwave');
    expect(restored.recents).toHaveLength(1);
    expect(restored.progress.quizAttempts).toEqual([]);
    expect(restored.progress.streak.current).toBe(0);
    expect(restored.progress.dailyDrill.date).toBeNull();
  });

  it('round-trips v2 progress', () => {
    const data = structuredClone(DEFAULT_USER_DATA);
    data.progress.streak = { current: 3, longest: 7, lastActiveDate: '2026-12-23' };
    data.progress.flashcardMastery = { 'fc-ohms-law': 'known' };
    data.progress.quizAttempts = [
      { at: 1, mode: 'daily', correct: 4, total: 5, byTopic: { motors: { correct: 1, total: 1 } } },
    ];
    const restored = importUserData(exportUserData(data));
    expect(restored.progress.streak.longest).toBe(7);
    expect(restored.progress.flashcardMastery['fc-ohms-law']).toBe('known');
    expect(restored.progress.quizAttempts[0].correct).toBe(4);
  });
});

describe('schema v3 migration (Phase 3)', () => {
  it('migrates v2 data, preserving progress, adding empty toolbelt', () => {
    const v2 = {
      app: 'daves-power-panel',
      data: {
        schemaVersion: 2,
        settings: { theme: 'dracula', lastDarkTheme: 'dracula', lastLightTheme: 'retro' },
        recents: [],
        progress: {
          quizAttempts: [],
          flashcardMastery: { 'fc-1': 'known' },
          streak: { current: 4, longest: 9, lastActiveDate: '2026-12-23' },
          dailyDrill: { date: null, correct: 0, total: 0 },
          gameBests: {},
        },
      },
    };
    const restored = importUserData(JSON.stringify(v2));
    expect(restored.schemaVersion).toBe(3);
    expect(restored.settings.theme).toBe('dracula');
    expect(restored.progress.streak.current).toBe(4);
    expect(restored.progress.flashcardMastery['fc-1']).toBe('known');
    expect(restored.toolbelt).toEqual({ checklistState: {}, panelSchedules: [] });
  });

  it('round-trips v3 toolbelt data and sanitizes junk', () => {
    const data = structuredClone(DEFAULT_USER_DATA);
    data.toolbelt.checklistState = { 'rough-in-inspection': { 'nail-plates': true } };
    data.toolbelt.panelSchedules = [
      {
        id: 'panel-1',
        name: 'Main',
        createdAt: 1,
        updatedAt: 2,
        circuits: [
          { id: 'c1', number: '1', description: 'Kitchen', breakerAmps: 20, loadWatts: 1200 },
        ],
      },
    ];
    const restored = importUserData(exportUserData(data));
    expect(restored.toolbelt.checklistState['rough-in-inspection']['nail-plates']).toBe(true);
    expect(restored.toolbelt.panelSchedules[0].circuits[0].description).toBe('Kitchen');

    const junk = importUserData(
      JSON.stringify({
        app: 'daves-power-panel',
        data: {
          schemaVersion: 3,
          toolbelt: {
            checklistState: { x: { a: true, b: 'yes' }, y: 'nope' },
            panelSchedules: [{ nope: true }, { id: 'ok', circuits: [{ nope: 1 }] }],
          },
        },
      }),
    );
    expect(junk.toolbelt.checklistState).toEqual({ x: { a: true } });
    expect(junk.toolbelt.panelSchedules).toHaveLength(1);
    expect(junk.toolbelt.panelSchedules[0].circuits).toEqual([]);
  });
});
