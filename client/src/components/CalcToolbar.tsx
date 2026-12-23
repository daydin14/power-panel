import { useMemo, useState } from 'react';
import { calcSharePath } from '../lib/shareCalc';
import { showToast } from '../lib/toast';
import { useAppStore } from '../stores/appStore';

export function CalcToolbar({
  calculatorId,
  inputs,
  summary,
}: {
  calculatorId: string;
  inputs: Record<string, string>;
  summary: string;
}) {
  const calcHistory = useAppStore((s) => s.data.calcHistory);
  const history = useMemo(
    () => calcHistory.filter((e) => e.calculatorId === calculatorId),
    [calcHistory, calculatorId],
  );
  const save = useAppStore((s) => s.saveCalcHistory);
  const remove = useAppStore((s) => s.deleteCalcHistory);
  const [label, setLabel] = useState('');

  const copyLink = async () => {
    const path = calcSharePath(calculatorId, inputs);
    const url = `${window.location.origin}${window.location.pathname}#${path}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Share link copied.');
    } catch {
      showToast('Could not copy the share link.', 'error');
    }
  };

  return (
    <section className="bg-base-200 space-y-3 rounded-2xl p-4" aria-label="Save and share">
      <div className="flex flex-wrap items-end gap-2">
        <label className="form-control min-w-40 flex-1">
          <span className="label-text mb-1 text-sm font-semibold">Save this calculation</span>
          <input
            className="input input-bordered input-sm"
            placeholder="Optional label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </label>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => {
            save({
              calculatorId,
              label: label.trim() || 'Saved calculation',
              inputs,
              summary,
            });
            setLabel('');
            showToast('Calculation saved.');
          }}
        >
          Save
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => void copyLink()}>
          Copy share link
        </button>
      </div>
      {history.length > 0 && (
        <ul className="space-y-1 text-sm">
          {history.slice(0, 6).map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-center gap-2">
              <a className="link link-hover" href={`#${calcSharePath(calculatorId, entry.inputs)}`}>
                {entry.label}
              </a>
              <span className="text-base-content/60">{entry.summary}</span>
              <button
                type="button"
                className="btn btn-ghost btn-xs"
                onClick={() => remove(entry.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
