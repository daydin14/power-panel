import type { ChecklistTemplate } from './types';
import type { PanelCircuit, PanelSchedule, ToolbeltData } from './storage';

/**
 * Pure Toolbelt logic: checklist check state, panel schedules, CSV export.
 * Kept free of React/localStorage so it is unit-testable.
 */

export function checklistProgress(
  template: ChecklistTemplate,
  state: Record<string, boolean> | undefined,
): { done: number; total: number; percent: number } {
  const total = template.items.length;
  const done = template.items.filter((i) => state?.[i.id]).length;
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function toggleChecklistItem(
  toolbelt: ToolbeltData,
  templateId: string,
  itemId: string,
): ToolbeltData {
  const next = structuredClone(toolbelt);
  const items = { ...(next.checklistState[templateId] ?? {}) };
  items[itemId] = !items[itemId];
  next.checklistState[templateId] = items;
  return next;
}

export function resetChecklist(toolbelt: ToolbeltData, templateId: string): ToolbeltData {
  const next = structuredClone(toolbelt);
  delete next.checklistState[templateId];
  return next;
}

let idCounter = 0;
export function newId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function createSchedule(name: string, now = Date.now()): PanelSchedule {
  return { id: newId('panel'), name: name.trim() || 'Panel schedule', createdAt: now, updatedAt: now, circuits: [] };
}

export function emptyCircuit(number = ''): PanelCircuit {
  return { id: newId('ckt'), number, description: '', breakerAmps: null, loadWatts: null };
}

/** Next free odd/even circuit number suggestion (panels number down each side). */
export function suggestNextCircuitNumber(schedule: PanelSchedule): string {
  const used = new Set(schedule.circuits.map((c) => c.number.trim()));
  for (let n = 1; n <= 200; n += 1) {
    if (!used.has(String(n))) return String(n);
  }
  return '';
}

export function upsertSchedule(toolbelt: ToolbeltData, schedule: PanelSchedule): ToolbeltData {
  const next = structuredClone(toolbelt);
  const stamped = { ...schedule, updatedAt: Date.now() };
  const idx = next.panelSchedules.findIndex((s) => s.id === schedule.id);
  if (idx >= 0) next.panelSchedules[idx] = stamped;
  else next.panelSchedules = [stamped, ...next.panelSchedules];
  return next;
}

export function deleteSchedule(toolbelt: ToolbeltData, scheduleId: string): ToolbeltData {
  const next = structuredClone(toolbelt);
  next.panelSchedules = next.panelSchedules.filter((s) => s.id !== scheduleId);
  return next;
}

/** Circuits sorted by numeric circuit number (non-numeric last, stable). */
export function sortedCircuits(schedule: PanelSchedule): PanelCircuit[] {
  const num = (c: PanelCircuit) => {
    const n = parseInt(c.number, 10);
    return Number.isNaN(n) ? Number.MAX_SAFE_INTEGER : n;
  };
  return [...schedule.circuits].sort((a, b) => num(a) - num(b) || a.number.localeCompare(b.number));
}

export function scheduleTotals(schedule: PanelSchedule): {
  circuits: number;
  totalLoadWatts: number;
  totalBreakerAmps: number;
} {
  return {
    circuits: schedule.circuits.length,
    totalLoadWatts: schedule.circuits.reduce((sum, c) => sum + (c.loadWatts ?? 0), 0),
    totalBreakerAmps: schedule.circuits.reduce((sum, c) => sum + (c.breakerAmps ?? 0), 0),
  };
}

function csvCell(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function scheduleToCsv(schedule: PanelSchedule): string {
  const lines = [
    ['Panel', schedule.name].map(csvCell).join(','),
    ['Circuit', 'Description', 'Breaker (A)', 'Load (W)', 'Notes'].map(csvCell).join(','),
    ...sortedCircuits(schedule).map((c) =>
      [c.number, c.description, c.breakerAmps, c.loadWatts, c.notes ?? ''].map(csvCell).join(','),
    ),
  ];
  const totals = scheduleTotals(schedule);
  lines.push(['', 'Totals', totals.totalBreakerAmps, totals.totalLoadWatts, ''].map(csvCell).join(','));
  return lines.join('\n');
}

export function checklistToCsv(
  template: ChecklistTemplate,
  state: Record<string, boolean> | undefined,
): string {
  const lines = [
    ['Checklist', template.title].map(csvCell).join(','),
    ['Done', 'Item', 'Note'].map(csvCell).join(','),
    ...template.items.map((i) =>
      [state?.[i.id] ? 'yes' : 'no', i.label, i.note ?? ''].map(csvCell).join(','),
    ),
  ];
  return lines.join('\n');
}
