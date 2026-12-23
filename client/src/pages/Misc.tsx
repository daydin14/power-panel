import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Disclaimer } from '../components/Logo';
import { exportUserData, importUserData, type UserData } from '../lib/storage';
import { showToast } from '../lib/toast';
import { THEMES, useAppStore } from '../stores/appStore';

function dataSummary(data: UserData): string[] {
  const checks = Object.values(data.toolbelt.checklistState).reduce(
    (n, items) => n + Object.values(items).filter(Boolean).length,
    0,
  );
  const loto = Object.values(data.lotoDone).filter(Boolean).length;
  return [
    `Theme: ${data.settings.theme}`,
    `${data.recents.length} recent item${data.recents.length === 1 ? '' : 's'}`,
    `${data.progress.quizAttempts.length} quiz attempt${data.progress.quizAttempts.length === 1 ? '' : 's'}`,
    `${Object.keys(data.progress.flashcardMastery).length} flashcard mastery record${
      Object.keys(data.progress.flashcardMastery).length === 1 ? '' : 's'
    }`,
    `Streak: ${data.progress.streak.current} day${data.progress.streak.current === 1 ? '' : 's'}`,
    `${checks} checklist check${checks === 1 ? '' : 's'}`,
    `${data.toolbelt.panelSchedules.length} panel schedule${
      data.toolbelt.panelSchedules.length === 1 ? '' : 's'
    }`,
    `${loto} LOTO step${loto === 1 ? '' : 's'} checked`,
  ];
}

export function SettingsPage() {
  const data = useAppStore((s) => s.data);
  const setTheme = useAppStore((s) => s.setTheme);
  const replaceData = useAppStore((s) => s.replaceData);
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pendingImport, setPendingImport] = useState<UserData | null>(null);

  const doExport = () => {
    const blob = new Blob([exportUserData(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'daves-power-panel-data.json';
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ ok: true, text: 'Exported. Keep that file somewhere safe.' });
    showToast('Backup exported. Keep that file somewhere safe.');
  };

  const stageImport = async (file: File) => {
    try {
      const text = await file.text();
      setPendingImport(importUserData(text));
      setMessage(null);
    } catch (err) {
      setPendingImport(null);
      const text = err instanceof Error ? err.message : 'Could not import that file.';
      setMessage({ ok: false, text });
      showToast(text, 'error');
    }
  };

  const confirmImport = () => {
    if (!pendingImport) return;
    replaceData(pendingImport);
    setPendingImport(null);
    setMessage({ ok: true, text: 'Import complete — your data is restored.' });
    showToast('Import complete — your data is restored.');
  };

  useEffect(() => {
    if (!pendingImport) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingImport(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [pendingImport]);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-black">⚙ Settings</h1>

      <section className="bg-base-200 space-y-3 rounded-2xl p-5">
        <h2 className="font-bold">Theme</h2>
        <p className="text-base-content/70 text-sm">
          Pick a look. The ☀️/🌙 button in the header flips between your last
          light and dark choices.
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {THEMES.map((t) => (
            <button
              key={t.name}
              data-theme={t.name}
              onClick={() => setTheme(t.name)}
              className={`rounded-xl border-2 p-3 text-left ${
                data.settings.theme === t.name ? 'border-primary' : 'border-transparent'
              } bg-base-100 text-base-content`}
            >
              <span className="mb-2 flex gap-1" aria-hidden>
                <span className="bg-primary h-4 w-4 rounded-full" />
                <span className="bg-secondary h-4 w-4 rounded-full" />
                <span className="bg-accent h-4 w-4 rounded-full" />
              </span>
              <span className="block text-sm font-semibold">
                {t.dark ? '🌙' : '☀️'} {t.label}
              </span>
              {data.settings.theme === t.name && (
                <span className="text-primary text-xs font-bold">Active ✓</span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-base-200 space-y-3 rounded-2xl p-5">
        <h2 className="font-bold">Your data</h2>
        <p className="text-base-content/70 text-sm">
          Theme, recent items, quiz progress, flashcard mastery, streaks,
          bookmarks, saved calculations, checklist checks, LOTO steps, and
          panel schedules live only in this browser. Export a backup, or
          import one on a new device. Import asks before it replaces what is
          already saved.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-primary btn-sm" onClick={doExport}>
            ⬇ Export JSON
          </button>
          <button className="btn btn-outline btn-sm" onClick={() => fileRef.current?.click()}>
            ⬆ Import JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            aria-label="Import data file"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void stageImport(file);
              e.target.value = '';
            }}
          />
        </div>
        {message && (
          <p
            className={message.ok ? 'text-success text-sm' : 'text-error text-sm'}
            role={message.ok ? 'status' : 'alert'}
          >
            {message.text}
          </p>
        )}
      </section>

      {pendingImport && (
        <dialog className="modal modal-open" aria-labelledby="import-confirm-title">
          <div className="modal-box space-y-3">
            <h2 id="import-confirm-title" className="text-lg font-bold">
              Replace saved data?
            </h2>
            <p className="text-sm">
              Importing this backup will overwrite everything currently stored
              in this browser. This cannot be undone unless you exported first.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="bg-base-200 rounded-xl p-3">
                <h3 className="mb-1 text-sm font-semibold">Currently saved</h3>
                <ul className="text-base-content/80 list-inside list-disc text-sm">
                  {dataSummary(data).map((line) => (
                    <li key={`cur-${line}`}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-base-200 rounded-xl p-3">
                <h3 className="mb-1 text-sm font-semibold">From the backup file</h3>
                <ul className="text-base-content/80 list-inside list-disc text-sm">
                  {dataSummary(pendingImport).map((line) => (
                    <li key={`new-${line}`}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="modal-action">
              <button className="btn btn-ghost" onClick={() => setPendingImport(null)}>
                Cancel
              </button>
              <button className="btn btn-error" onClick={confirmImport}>
                Replace my data
              </button>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button type="button" onClick={() => setPendingImport(null)}>
              close
            </button>
          </form>
        </dialog>
      )}

      <section className="bg-base-200 space-y-2 rounded-2xl p-5">
        <h2 className="font-bold">About</h2>
        <p className="text-base-content/70 text-sm">
          Dave&apos;s Power Panel v0.5.0 (Phase 1: Ohmbook, Load Calc, Spark
          Notes; Phase 2: Circuit Academy, Codebook; Phase 3: Junction,
          WireGuide, Grounded, Toolbelt). Static site, no backend, no accounts.
          On the hosted site, anonymous page-view analytics run through Google
          Tag Manager and Google Analytics. Study progress, bookmarks,
          calculators, and checklists stay strictly local in this browser.
          Install it from your browser menu and it works offline.
        </p>
        <Disclaimer compact />
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="space-y-3 py-10 text-center">
      <div className="text-6xl" aria-hidden>
        🔌
      </div>
      <h1 className="text-3xl font-black">That circuit goes nowhere</h1>
      <p className="text-base-content/70">The page you&apos;re looking for isn&apos;t in the panel.</p>
      <Link to="/" className="btn btn-primary btn-sm">
        ← Back home
      </Link>
    </div>
  );
}
