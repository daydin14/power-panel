import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Disclaimer } from '../components/Logo';
import { sectionById } from '../content/sections';
import { exportUserData, importUserData } from '../lib/storage';
import { THEMES, useAppStore } from '../stores/appStore';

/** Honest placeholder for Phase 2/3 sections. */
export function PlaceholderPage({ sectionId }: { sectionId: string }) {
  const section = sectionById(sectionId);
  if (!section) return <NotFoundPage />;
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <header className="space-y-2 text-center">
        <div className="text-6xl" aria-hidden>
          {section.icon}
        </div>
        <h1 className="text-3xl font-black">{section.name}</h1>
        <p className="text-base-content/70">{section.tagline}</p>
        <span className="badge badge-warning">Coming in Phase {section.phase}</span>
      </header>
      <section className="bg-base-200 rounded-2xl p-5">
        <h2 className="mb-3 font-bold">What&apos;s planned here</h2>
        <ul className="list-inside list-disc space-y-1.5">
          {section.planned.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <p className="text-base-content/70 text-center">
        Dave&apos;s Power Panel is built in phases, one pull request at a time.
        Meanwhile, these sections are ready:
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link to="/ohmbook" className="btn btn-primary btn-sm rounded-full">Ω Ohmbook</Link>
        <Link to="/load-calc" className="btn btn-outline btn-sm rounded-full">🧮 Load Calc</Link>
        <Link to="/spark-notes" className="btn btn-outline btn-sm rounded-full">✦ Spark Notes</Link>
        <Link to="/circuit-academy" className="btn btn-outline btn-sm rounded-full">🎓 Circuit Academy</Link>
        <Link to="/codebook" className="btn btn-outline btn-sm rounded-full">📖 Codebook</Link>
      </div>
    </div>
  );
}

export function SettingsPage() {
  const data = useAppStore((s) => s.data);
  const setTheme = useAppStore((s) => s.setTheme);
  const replaceData = useAppStore((s) => s.replaceData);
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const doExport = () => {
    const blob = new Blob([exportUserData(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'daves-power-panel-data.json';
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ ok: true, text: 'Exported. Keep that file somewhere safe.' });
  };

  const doImport = async (file: File) => {
    try {
      const text = await file.text();
      replaceData(importUserData(text));
      setMessage({ ok: true, text: 'Import complete — your data is restored.' });
    } catch (err) {
      setMessage({
        ok: false,
        text: err instanceof Error ? err.message : 'Could not import that file.',
      });
    }
  };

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
          checklist checks, and panel schedules live only in this browser. Export a backup, or import one
          on a new device.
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
              if (file) void doImport(file);
              e.target.value = '';
            }}
          />
        </div>
        {message && (
          <p className={message.ok ? 'text-success text-sm' : 'text-error text-sm'}>
            {message.text}
          </p>
        )}
      </section>

      <section className="bg-base-200 space-y-2 rounded-2xl p-5">
        <h2 className="font-bold">About</h2>
        <p className="text-base-content/70 text-sm">
          Dave&apos;s Power Panel v0.3.1 (Phase 1: Ohmbook, Load Calc, Spark
          Notes; Phase 2: Circuit Academy, Codebook; Phase 3: Junction,
          WireGuide, Grounded, Toolbelt). Static site, no backend, no accounts, no tracking — install
          it from your browser menu and it works offline.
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
