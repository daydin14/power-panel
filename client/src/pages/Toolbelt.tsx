import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Disclaimer } from '../components/Logo';
import { showToast } from '../lib/toast';
import { CHECKLISTS, LOADOUTS } from '../content/toolbelt';
import type { PanelCircuit, PanelSchedule } from '../lib/storage';
import {
  checklistProgress,
  checklistToCsv,
  createSchedule,
  emptyCircuit,
  scheduleToCsv,
  scheduleTotals,
  sortedCircuits,
  suggestNextCircuitNumber,
} from '../lib/toolbelt';
import { useAppStore } from '../stores/appStore';

function download(filename: string, text: string, mime = 'text/csv') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

type Tab = 'checklists' | 'schedules' | 'loadouts';

export function ToolbeltPage() {
  const [params, setParams] = useSearchParams();
  const tab = (params.get('tab') as Tab) || 'checklists';
  const toolbelt = useAppStore((s) => s.data.toolbelt);
  const toggleItem = useAppStore((s) => s.toggleChecklistItem);
  const resetList = useAppStore((s) => s.resetChecklist);
  const saveSchedule = useAppStore((s) => s.savePanelSchedule);
  const deleteSchedule = useAppStore((s) => s.deletePanelSchedule);
  const addRecent = useAppStore((s) => s.addRecent);

  const checklist = CHECKLISTS.find((c) => c.id === params.get('checklist'));
  const [draft, setDraft] = useState<PanelSchedule | null>(null);
  const [savedNote, setSavedNote] = useState('');

  useEffect(() => {
    if (checklist) {
      addRecent({
        kind: 'checklist',
        id: checklist.id,
        title: checklist.title,
        path: `/toolbelt?tab=checklists&checklist=${checklist.id}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checklist?.id]);

  const setTab = (t: Tab) => setParams({ tab: t });

  /* ---------------- Checklist detail ---------------- */
  if (checklist) {
    const state = toolbelt.checklistState[checklist.id];
    const progress = checklistProgress(checklist, state);
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="no-print">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Toolbelt', to: '/toolbelt' },
              { label: checklist.title },
            ]}
          />
        </div>
        <section className="print-sheet bg-base-200 rounded-2xl p-5">
          <header className="space-y-1">
            <h1 className="text-2xl font-black">🧰 {checklist.title}</h1>
            <p className="text-base-content/70">{checklist.summary}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="badge badge-primary">{checklist.jobType}</span>
              <progress
                className="progress progress-primary w-40"
                value={progress.done}
                max={progress.total}
                aria-label={`${progress.done} of ${progress.total} items done`}
              />
              <span className="text-sm font-semibold">
                {progress.done}/{progress.total} ({progress.percent}%)
              </span>
            </div>
          </header>
          <ol className="mt-4 space-y-2">
            {checklist.items.map((item) => (
              <li key={item.id} className={`bg-base-100/70 rounded-xl p-3 ${state?.[item.id] ? 'opacity-60' : ''}`}>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary mt-0.5 shrink-0"
                    checked={!!state?.[item.id]}
                    onChange={() => toggleItem(checklist.id, item.id)}
                    aria-label={item.label}
                  />
                  <span>
                    <span className="font-semibold">{item.label}</span>
                    {item.note && <span className="text-base-content/70 block text-sm">{item.note}</span>}
                  </span>
                </label>
              </li>
            ))}
          </ol>
          {progress.done === progress.total && progress.total > 0 && (
            <p className="bg-success/15 border-success/40 mt-3 rounded-xl border p-3 font-semibold">
              ✅ Checklist complete. Nice work — walk it once more with fresh eyes before you call it done.
            </p>
          )}
        </section>
        <div className="flex flex-wrap gap-2 no-print">
          <button className="btn btn-primary btn-sm" onClick={() => window.print()}>
            🖨️ Print
          </button>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              download(`${checklist.id}.csv`, checklistToCsv(checklist, state));
              showToast('Checklist CSV exported.');
            }}
          >
            ⬇ Export CSV
          </button>
          <button
            className="btn btn-outline btn-sm"
            onClick={() =>
              download(
                `${checklist.id}.json`,
                JSON.stringify({ template: checklist, checked: state ?? {} }, null, 2),
                'application/json',
              )
            }
          >
            ⬇ Export JSON
          </button>
          {progress.done > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={() => resetList(checklist.id)}>
              ↺ Reset checks
            </button>
          )}
        </div>
        <Disclaimer compact />
      </div>
    );
  }

  /* ---------------- Panel schedule editor ---------------- */
  const editCircuit = (id: string, patch: Partial<PanelCircuit>) => {
    if (!draft) return;
    setDraft({ ...draft, circuits: draft.circuits.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
    setSavedNote('');
  };

  return (
    <div className="space-y-5">
      <header className="no-print">
        <h1 className="text-3xl font-black">🧰 Toolbelt</h1>
        <p className="text-base-content/70 mt-1">
          Pocket checklists, a panel schedule builder, and loadouts by job type.
          Check state and schedules save in your browser.
        </p>
      </header>

      <div className="tabs tabs-box w-fit no-print" role="tablist" aria-label="Toolbelt sections">
        {(
          [
            ['checklists', '✅ Checklists'],
            ['schedules', '🔌 Panel schedules'],
            ['loadouts', '🎒 Loadouts'],
          ] as [Tab, string][]
        ).map(([t, label]) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={`tab ${tab === t ? 'tab-active' : ''}`}
            onClick={() => setTab(t)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'checklists' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {CHECKLISTS.map((c) => {
            const progress = checklistProgress(c, toolbelt.checklistState[c.id]);
            return (
              <button
                key={c.id}
                onClick={() => setParams({ tab: 'checklists', checklist: c.id })}
                className="card bg-base-200 border-base-300 hover:border-primary/60 border text-left transition-colors"
              >
                <div className="card-body p-5">
                  <h2 className="card-title text-base leading-snug">{c.title}</h2>
                  <p className="text-base-content/70 text-sm">{c.summary}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="badge badge-primary badge-sm">{c.jobType}</span>
                    <span className="badge badge-ghost badge-sm">{c.items.length} items</span>
                    {progress.done > 0 && (
                      <span className="badge badge-success badge-sm">
                        {progress.done}/{progress.total} done
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {tab === 'schedules' && !draft && (
        <div className="space-y-3">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setDraft(createSchedule('New panel schedule'))}
          >
            ＋ New panel schedule
          </button>
          {toolbelt.panelSchedules.length === 0 && (
            <p className="text-base-content/60">
              No schedules yet. Build one circuit by circuit — number, description,
              breaker size, load — then print it for the panel door.
            </p>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            {toolbelt.panelSchedules.map((s) => {
              const totals = scheduleTotals(s);
              return (
                <div key={s.id} className="card bg-base-200 border-base-300 border">
                  <div className="card-body p-5">
                    <h2 className="card-title text-base">{s.name}</h2>
                    <p className="text-base-content/70 text-sm">
                      {totals.circuits} circuit{totals.circuits === 1 ? '' : 's'} · {totals.totalLoadWatts.toLocaleString()} W total load ·
                      updated {new Date(s.updatedAt).toLocaleDateString()}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button className="btn btn-primary btn-sm" onClick={() => setDraft(structuredClone(s))}>
                        Open / edit
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => download(`${s.name.replace(/\s+/g, '-').toLowerCase()}.csv`, scheduleToCsv(s))}
                      >
                        ⬇ CSV
                      </button>
                      <button
                        className="btn btn-ghost btn-sm text-error"
                        onClick={() => {
                          if (window.confirm(`Delete schedule “${s.name}”?`)) deleteSchedule(s.id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'schedules' && draft && (
        <div className="space-y-4">
          <section className="print-sheet bg-base-200 rounded-2xl p-5">
            <label className="form-control">
              <span className="label-text mb-1 font-bold">Panel name / location</span>
              <input
                className="input input-bordered w-full max-w-md"
                value={draft.name}
                onChange={(e) => { setDraft({ ...draft, name: e.target.value }); setSavedNote(''); }}
                aria-label="Panel name"
              />
            </label>
            <div className="mt-4 overflow-x-auto">
              <table className="table-sm table w-full">
                <thead>
                  <tr>
                    <th>Circuit</th>
                    <th>Description</th>
                    <th>Breaker (A)</th>
                    <th>Load (W)</th>
                    <th>Notes</th>
                    <th className="no-print"><span className="sr-only">Remove</span></th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCircuits(draft).map((c) => (
                    <tr key={c.id}>
                      <td>
                        <input
                          className="input input-bordered input-sm w-16"
                          value={c.number}
                          onChange={(e) => editCircuit(c.id, { number: e.target.value })}
                          aria-label="Circuit number"
                        />
                      </td>
                      <td>
                        <input
                          className="input input-bordered input-sm w-full min-w-36"
                          value={c.description}
                          placeholder="e.g. Kitchen counter GFCI"
                          onChange={(e) => editCircuit(c.id, { description: e.target.value })}
                          aria-label="Circuit description"
                        />
                      </td>
                      <td>
                        <input
                          className="input input-bordered input-sm w-20"
                          type="number"
                          inputMode="numeric"
                          value={c.breakerAmps ?? ''}
                          onChange={(e) =>
                            editCircuit(c.id, { breakerAmps: e.target.value === '' ? null : Number(e.target.value) })
                          }
                          aria-label="Breaker amps"
                        />
                      </td>
                      <td>
                        <input
                          className="input input-bordered input-sm w-24"
                          type="number"
                          inputMode="numeric"
                          value={c.loadWatts ?? ''}
                          onChange={(e) =>
                            editCircuit(c.id, { loadWatts: e.target.value === '' ? null : Number(e.target.value) })
                          }
                          aria-label="Load watts"
                        />
                      </td>
                      <td>
                        <input
                          className="input input-bordered input-sm w-full min-w-28"
                          value={c.notes ?? ''}
                          onChange={(e) => editCircuit(c.id, { notes: e.target.value })}
                          aria-label="Circuit notes"
                        />
                      </td>
                      <td className="no-print">
                        <button
                          className="btn btn-ghost btn-xs text-error"
                          aria-label={`Remove circuit ${c.number || ''}`}
                          onClick={() =>
                            setDraft({ ...draft, circuits: draft.circuits.filter((x) => x.id !== c.id) })
                          }
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {draft.circuits.length === 0 && (
              <p className="text-base-content/60 mt-2 text-sm">No circuits yet — add your first one below.</p>
            )}
            <p className="mt-3 text-sm font-semibold">
              Totals: {scheduleTotals(draft).circuits} circuit{scheduleTotals(draft).circuits === 1 ? '' : 's'} ·{' '}
              {scheduleTotals(draft).totalLoadWatts.toLocaleString()} W ·{' '}
              {scheduleTotals(draft).totalBreakerAmps} A of breakers
            </p>
            <p className="text-base-content/60 mt-1 text-xs">
              A directory must identify every circuit (NEC 408.4). Load watts are
              your estimate for planning — not a load calculation.
            </p>
          </section>
          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              className="btn btn-outline btn-sm"
              onClick={() =>
                setDraft({
                  ...draft,
                  circuits: [...draft.circuits, emptyCircuit(suggestNextCircuitNumber(draft))],
                })
              }
            >
              ＋ Add circuit
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                saveSchedule(draft);
                setSavedNote('Saved ✓');
                showToast('Panel schedule saved.');
              }}
            >
              💾 Save schedule
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
              🖨️ Print
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => download(`${draft.name.replace(/\s+/g, '-').toLowerCase()}.csv`, scheduleToCsv(draft))}
            >
              ⬇ Export CSV
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setDraft(null)}>
              ← All schedules
            </button>
            {savedNote && <span className="text-success text-sm font-semibold">{savedNote}</span>}
          </div>
        </div>
      )}

      {tab === 'loadouts' && (
        <div className="grid gap-3 lg:grid-cols-2">
          {LOADOUTS.map((l) => (
            <section key={l.id} className="card bg-base-200 border-base-300 border">
              <div className="card-body space-y-3 p-5">
                <div>
                  <h2 className="card-title text-base">{l.title}</h2>
                  <p className="text-base-content/70 text-sm">{l.summary}</p>
                  <span className="badge badge-primary badge-sm mt-1">{l.jobType}</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-1 font-bold">🧰 Tools</h3>
                    <ul className="list-inside list-disc space-y-0.5 text-sm">
                      {l.tools.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold">📦 Materials</h3>
                    <ul className="list-inside list-disc space-y-0.5 text-sm">
                      {l.materials.map((m) => <li key={m}>{m}</li>)}
                    </ul>
                  </div>
                </div>
                {l.notes?.length ? (
                  <ul className="bg-warning/10 border-warning/40 space-y-1 rounded-xl border p-3 text-sm">
                    {l.notes.map((n) => <li key={n}>⚠️ {n}</li>)}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      )}

      <Disclaimer compact />
    </div>
  );
}
