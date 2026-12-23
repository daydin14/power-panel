import { describe, expect, it } from 'vitest';
import type { ChecklistTemplate } from './types';
import { DEFAULT_TOOLBELT, type PanelSchedule } from './storage';
import {
  checklistProgress,
  checklistToCsv,
  createSchedule,
  deleteSchedule,
  emptyCircuit,
  resetChecklist,
  scheduleToCsv,
  scheduleTotals,
  sortedCircuits,
  suggestNextCircuitNumber,
  toggleChecklistItem,
  upsertSchedule,
} from './toolbelt';

const TEMPLATE: ChecklistTemplate = {
  id: 'test-list',
  title: 'Test list',
  jobType: 'Test',
  summary: 'A list for tests.',
  items: [
    { id: 'a', label: 'First thing' },
    { id: 'b', label: 'Second, with comma', note: 'NEC 300.4' },
    { id: 'c', label: 'Third "quoted" thing' },
  ],
};

describe('checklist logic', () => {
  it('progress counts only template items', () => {
    expect(checklistProgress(TEMPLATE, undefined)).toEqual({ done: 0, total: 3, percent: 0 });
    expect(checklistProgress(TEMPLATE, { a: true, b: true, ghost: true })).toEqual({
      done: 2,
      total: 3,
      percent: 67,
    });
  });

  it('toggle flips without mutating the original', () => {
    const t1 = toggleChecklistItem(DEFAULT_TOOLBELT, 'test-list', 'a');
    expect(t1.checklistState['test-list'].a).toBe(true);
    expect(DEFAULT_TOOLBELT.checklistState).toEqual({});
    const t2 = toggleChecklistItem(t1, 'test-list', 'a');
    expect(t2.checklistState['test-list'].a).toBe(false);
  });

  it('reset clears one template only', () => {
    let t = toggleChecklistItem(DEFAULT_TOOLBELT, 'test-list', 'a');
    t = toggleChecklistItem(t, 'other', 'x');
    const reset = resetChecklist(t, 'test-list');
    expect(reset.checklistState['test-list']).toBeUndefined();
    expect(reset.checklistState.other.x).toBe(true);
  });

  it('CSV escapes commas and quotes', () => {
    const csv = checklistToCsv(TEMPLATE, { a: true });
    expect(csv).toContain('yes,First thing,');
    expect(csv).toContain('no,"Second, with comma",NEC 300.4');
    expect(csv).toContain('"Third ""quoted"" thing"');
  });
});

function sampleSchedule(): PanelSchedule {
  const s = createSchedule('Main panel', 1000);
  s.circuits = [
    { ...emptyCircuit('12'), description: 'Kitchen counter', breakerAmps: 20, loadWatts: 1500 },
    { ...emptyCircuit('2'), description: 'Living room lights', breakerAmps: 15, loadWatts: 300 },
    { ...emptyCircuit(''), description: 'Spare', breakerAmps: null, loadWatts: null },
  ];
  return s;
}

describe('panel schedule logic', () => {
  it('suggests the next free circuit number', () => {
    expect(suggestNextCircuitNumber(sampleSchedule())).toBe('1');
    const s = sampleSchedule();
    s.circuits.push(emptyCircuit('1'));
    expect(suggestNextCircuitNumber(s)).toBe('3');
  });

  it('sorts by circuit number, unnumbered last', () => {
    expect(sortedCircuits(sampleSchedule()).map((c) => c.number)).toEqual(['2', '12', '']);
  });

  it('totals ignore nulls', () => {
    expect(scheduleTotals(sampleSchedule())).toEqual({
      circuits: 3,
      totalLoadWatts: 1800,
      totalBreakerAmps: 35,
    });
  });

  it('upsert inserts then replaces; delete removes', () => {
    const s = sampleSchedule();
    let t = upsertSchedule(DEFAULT_TOOLBELT, s);
    expect(t.panelSchedules).toHaveLength(1);
    t = upsertSchedule(t, { ...s, name: 'Renamed' });
    expect(t.panelSchedules).toHaveLength(1);
    expect(t.panelSchedules[0].name).toBe('Renamed');
    t = deleteSchedule(t, s.id);
    expect(t.panelSchedules).toHaveLength(0);
  });

  it('CSV has header, sorted rows, and totals', () => {
    const csv = scheduleToCsv(sampleSchedule());
    const lines = csv.split('\n');
    expect(lines[0]).toBe('Panel,Main panel');
    expect(lines[1]).toBe('Circuit,Description,Breaker (A),Load (W),Notes');
    expect(lines[2]).toContain('2,Living room lights,15,300');
    expect(lines.at(-1)).toBe(',Totals,35,1800,');
  });
});
