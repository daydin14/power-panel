import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookmarkButton } from '../components/BookmarkButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Disclaimer } from '../components/Logo';
import { TocRail } from '../components/TocRail';
import { DIAGRAMS } from '../content/junction';
import { PROCEDURES } from '../content/procedures';
import { termById } from '../content/glossary';
import type { Difficulty } from '../lib/types';
import { useAppStore } from '../stores/appStore';

const DIFFICULTIES: ('all' | Difficulty)[] = ['all', 'apprentice', 'journeyman', 'master'];

export function WireGuidePage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>('all');
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});
  const addRecent = useAppStore((s) => s.addRecent);

  const procedure = PROCEDURES.find((p) => p.id === params.get('procedure'));

  useEffect(() => {
    setDoneSteps({});
    if (procedure) {
      addRecent({
        kind: 'procedure',
        id: procedure.id,
        title: procedure.title,
        path: `/wireguide?procedure=${procedure.id}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [procedure?.id]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROCEDURES.filter((p) => {
      if (difficulty !== 'all' && p.difficulty !== difficulty) return false;
      if (!q) return true;
      return `${p.title} ${p.summary} ${p.keywords ?? ''} ${p.tools.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, difficulty]);

  if (procedure) {
    const doneCount = procedure.steps.filter((_, i) => doneSteps[i]).length;
    const toc = [
      { id: 'wg-safety', text: 'Safety first', level: 2 },
      { id: 'wg-tools', text: 'Tools & materials', level: 2 },
      { id: 'wg-steps', text: 'Steps', level: 2 },
      ...(procedure.relatedDiagrams?.length || procedure.relatedTerms?.length
        ? [{ id: 'wg-keep-going', text: 'Keep going', level: 2 }]
        : []),
    ];
    return (
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-start lg:gap-6">
      <article className="mx-auto max-w-3xl space-y-5 lg:mx-0">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'WireGuide', to: '/wireguide' },
            { label: procedure.title },
          ]}
        />
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">🛠️ {procedure.title}</h1>
          <p className="text-base-content/70 text-lg">{procedure.summary}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
            <span className="badge badge-primary shrink-0 capitalize">{procedure.difficulty}</span>
            {procedure.estMinutes && (
              <span className="badge badge-outline shrink-0">⏱ ~{procedure.estMinutes} min</span>
            )}
            {procedure.necRef && <span className="badge badge-outline shrink-0">{procedure.necRef}</span>}
            <span className="text-base-content/50 shrink-0 whitespace-nowrap">
              Reviewed {procedure.lastReviewed}
            </span>
          </div>
          <BookmarkButton
            kind="procedure"
            id={procedure.id}
            title={procedure.title}
            path={`/wireguide?procedure=${procedure.id}`}
          />
        </header>

        {/* Safety always renders FIRST — spec rule. */}
        <section id="wg-safety" className="bg-error/10 border-error/50 scroll-mt-24 rounded-2xl border-2 p-5" aria-label="Safety first">
          <h2 className="mb-2 font-bold">🦺 Safety first — read before touching anything</h2>
          <ul className="list-inside list-disc space-y-1.5">
            {procedure.safety.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <div id="wg-tools" className="grid scroll-mt-24 gap-3 sm:grid-cols-2">
          <div className="collapse-arrow collapse bg-base-200">
            <input type="checkbox" defaultChecked aria-label="Toggle tools list" />
            <div className="collapse-title font-bold">🧰 Tools</div>
            <div className="collapse-content">
              <ul className="list-inside list-disc space-y-1 text-sm">
                {procedure.tools.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
          <div className="collapse-arrow collapse bg-base-200">
            <input type="checkbox" defaultChecked aria-label="Toggle materials list" />
            <div className="collapse-title font-bold">📦 Materials</div>
            <div className="collapse-content">
              <ul className="list-inside list-disc space-y-1 text-sm">
                {procedure.materials.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <section id="wg-steps" className="scroll-mt-24" aria-label="Steps">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h2 className="font-bold">Steps</h2>
            <progress
              className="progress progress-primary w-40"
              value={doneCount}
              max={procedure.steps.length}
              aria-label={`${doneCount} of ${procedure.steps.length} steps done`}
            />
            <span className="text-base-content/60 text-sm">
              {doneCount}/{procedure.steps.length} done
            </span>
            {doneCount > 0 && (
              <button className="btn btn-ghost btn-xs" onClick={() => setDoneSteps({})}>
                Reset
              </button>
            )}
          </div>
          <ol className="space-y-3">
            {procedure.steps.map((step, i) => (
              <li
                key={step.title}
                className={`bg-base-200 rounded-2xl p-4 ${doneSteps[i] ? 'opacity-60' : ''}`}
              >
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary mt-0.5 shrink-0"
                    checked={!!doneSteps[i]}
                    onChange={() => setDoneSteps((d) => ({ ...d, [i]: !d[i] }))}
                    aria-label={`Mark step ${i + 1} done`}
                  />
                  <span>
                    <span className="font-bold">
                      {i + 1}. {step.title}
                    </span>
                    <span className="text-base-content/80 mt-1 block text-sm leading-relaxed">
                      {step.detail}
                    </span>
                    {step.warning && (
                      <span className="text-warning mt-2 block text-sm font-semibold">
                        ⚠️ {step.warning}
                      </span>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ol>
          {doneCount === procedure.steps.length && (
            <p className="bg-success/15 border-success/40 mt-3 rounded-2xl border p-4 font-semibold">
              ✅ All steps checked. Restore power, test your work, and clean up —
              a finished job looks finished.
            </p>
          )}
        </section>

        {(procedure.relatedDiagrams?.length || procedure.relatedTerms?.length) && (
          <section id="wg-keep-going" className="bg-base-200 scroll-mt-24 rounded-2xl p-5">
            <h2 className="mb-3 font-bold">Keep going</h2>
            <div className="flex flex-wrap gap-2">
              {procedure.relatedDiagrams?.map((did) => {
                const d = DIAGRAMS.find((x) => x.id === did);
                return d ? (
                  <Link key={did} to={`/junction?diagram=${did}`} className="btn btn-primary btn-sm rounded-full">
                    🔀 {d.title}
                  </Link>
                ) : null;
              })}
              {procedure.relatedTerms?.map((tid) => {
                const term = termById(tid);
                return term ? (
                  <Link key={tid} to={`/spark-notes/${tid}`} className="btn btn-outline btn-sm rounded-full">
                    ✦ {term.term}
                  </Link>
                ) : null;
              })}
            </div>
          </section>
        )}
        <Disclaimer compact />
      </article>
      <TocRail items={toc} />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-black">🛠️ WireGuide</h1>
        <p className="text-base-content/70 mt-1">
          Step-by-step how-to procedures. Safety steps first, every time —
          tools, materials, and warnings included.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <label className="input input-bordered flex min-w-56 flex-1 items-center gap-2 rounded-full">
          <span aria-hidden>🔍</span>
          <input
            className="grow"
            type="search"
            placeholder="Search procedures… (try “GFCI” or “bend”)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search procedures"
          />
        </label>
        <div className="join" role="group" aria-label="Filter by difficulty">
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              aria-pressed={difficulty === d}
              className={`btn btn-sm join-item capitalize ${difficulty === d ? 'btn-primary' : 'btn-outline'}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((p) => (
          <button
            key={p.id}
            onClick={() => setParams({ procedure: p.id })}
            className="card bg-base-200 border-base-300 lift-card border text-left"
          >
            <div className="card-body p-5">
              <h2 className="card-title text-base leading-snug">{p.title}</h2>
              <p className="text-base-content/70 text-sm">{p.summary}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="badge badge-primary badge-sm capitalize">{p.difficulty}</span>
                {p.estMinutes && <span className="badge badge-ghost badge-sm">⏱ ~{p.estMinutes} min</span>}
                <span className="badge badge-ghost badge-sm">{p.steps.length} steps</span>
              </div>
            </div>
          </button>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-base-content/60">No procedures match “{query}”.</p>
      )}
      <Disclaimer compact />
    </div>
  );
}
