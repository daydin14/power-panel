import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { marked } from 'marked';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Disclaimer } from '../components/Logo';
import { DIAGRAM_COMPONENTS } from '../components/diagrams';
import { BLUEPRINT_SYMBOLS, DIAGRAMS, SCENARIOS } from '../content/junction';
import { termById } from '../content/glossary';
import { PROCEDURES } from '../content/procedures';
import { useAppStore } from '../stores/appStore';

function Markdown({ body }: { body: string }) {
  const html = useMemo(() => marked.parse(body) as string, [body]);
  return <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />;
}

function TermLinks({ ids }: { ids?: string[] }) {
  if (!ids?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {ids.map((tid) => {
        const term = termById(tid);
        return term ? (
          <Link key={tid} to={`/spark-notes/${tid}`} className="btn btn-outline btn-sm rounded-full">
            ✦ {term.term}
          </Link>
        ) : null;
      })}
    </div>
  );
}

/** Simple line-drawn blueprint symbol glyphs, keyed by content glyph id. */
function SymbolGlyph({ glyph }: { glyph: string }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2 } as const;
  const t = (txt: string, x = 30, y = 24) => (
    <text x={x} y={y} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">{txt}</text>
  );
  const circle = <circle cx={30} cy={30} r={17} {...s} />;
  const body = (() => {
    switch (glyph) {
      case 'receptacle': return <>{circle}<line x1={22} y1={22} x2={38} y2={38} {...s} /><line x1={38} y1={22} x2={22} y2={38} {...s} /></>;
      case 'gfci-receptacle': return <>{circle}<line x1={22} y1={22} x2={38} y2={38} {...s} /><line x1={38} y1={22} x2={22} y2={38} {...s} />{t('GFI', 30, 58)}</>;
      case 'weatherproof': return <>{circle}<line x1={22} y1={22} x2={38} y2={38} {...s} /><line x1={38} y1={22} x2={22} y2={38} {...s} />{t('WP', 30, 58)}</>;
      case 'floor-receptacle': return <>{circle}<line x1={22} y1={22} x2={38} y2={38} {...s} /><line x1={38} y1={22} x2={22} y2={38} {...s} /><rect x={13} y={13} width={34} height={34} {...s} /></>;
      case 'switch': return <>{t('S', 24, 38)}<line x1={34} y1={34} x2={50} y2={16} {...s} /><circle cx={34} cy={34} r={3} fill="currentColor" /></>;
      case 'switch-3way': return <>{t('S', 20, 38)}{t('3', 36, 30)}<line x1={40} y1={34} x2={54} y2={18} {...s} /></>;
      case 'switch-4way': return <>{t('S', 20, 38)}{t('4', 36, 30)}<line x1={40} y1={34} x2={54} y2={18} {...s} /></>;
      case 'dimmer': return <>{t('S', 20, 38)}{t('D', 36, 30)}<line x1={40} y1={34} x2={54} y2={18} {...s} /></>;
      case 'motion-sensor': return <>{t('S', 20, 38)}{t('OS', 40, 30)}<line x1={44} y1={34} x2={56} y2={20} {...s} /></>;
      case 'ceiling-light': return <>{circle}<line x1={13} y1={30} x2={47} y2={30} {...s} /><line x1={30} y1={13} x2={30} y2={47} {...s} /></>;
      case 'recessed-light': return <>{circle}<circle cx={30} cy={30} r={9} {...s} /></>;
      case 'sconce': return <><line x1={10} y1={10} x2={10} y2={50} {...s} /><path d="M10 30 L34 18 A16 16 0 0 1 34 42 Z" {...s} /></>;
      case 'ceiling-fan': return <>{circle}<path d="M30 30 L30 8 M30 30 L49 41 M30 30 L11 41" {...s} /></>;
      case 'exhaust-fan': return <><rect x={13} y={13} width={34} height={34} {...s} /><path d="M30 30 L30 16 M30 30 L42 37 M30 30 L18 37" {...s} /></>;
      case 'smoke-detector': return <>{circle}{t('SD', 30, 35)}</>;
      case 'panel': return <><rect x={12} y={12} width={36} height={36} {...s} /><path d="M12 12 L48 48 M48 12 L12 48" {...s} /></>;
      case 'disconnect': return <><rect x={14} y={14} width={32} height={32} {...s} />{t('D', 30, 36)}</>;
      case 'junction-box': return <><rect x={16} y={16} width={28} height={28} {...s} /></>;
      case 'thermostat': return <>{circle}{t('T', 30, 36)}</>;
      case 'doorbell': return <>{circle}{t('DB', 30, 35)}</>;
      case 'dedicated-circuit': return <>{circle}{t('DC', 30, 35)}<line x1={30} y1={47} x2={30} y2={58} {...s} /></>;
      case 'data-outlet': return <><path d="M30 12 L48 44 L12 44 Z" {...s} />{t('TV', 30, 40)}</>;
      default: return <>{circle}{t('?', 30, 36)}</>;
    }
  })();
  return (
    <svg viewBox="0 0 60 60" className="h-14 w-14 shrink-0" role="img" aria-label={glyph}>
      {body}
    </svg>
  );
}

export function JunctionPage() {
  const [params, setParams] = useSearchParams();
  const diagramId = params.get('diagram');
  const scenarioId = params.get('scenario');
  const [symbolQuery, setSymbolQuery] = useState('');
  const addRecent = useAppStore((s) => s.addRecent);

  const diagram = DIAGRAMS.find((d) => d.id === diagramId);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);

  useEffect(() => {
    if (diagram) {
      addRecent({ kind: 'diagram', id: diagram.id, title: diagram.title, path: `/junction?diagram=${diagram.id}` });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diagram?.id]);

  if (diagram) {
    const DiagramComponent = DIAGRAM_COMPONENTS[diagram.id];
    const procedure = PROCEDURES.find((p) => p.id === diagram.relatedProcedure);
    return (
      <article className="mx-auto max-w-4xl space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Junction', to: '/junction' },
            { label: diagram.title },
          ]}
        />
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">🔀 {diagram.title}</h1>
          <p className="text-base-content/70 text-lg">{diagram.summary}</p>
          <span className="badge badge-primary capitalize">{diagram.difficulty}</span>{' '}
          <span className="text-base-content/50 text-sm">Reviewed {diagram.lastReviewed}</span>
        </header>

        {DiagramComponent && <DiagramComponent />}

        <section className="bg-base-200 rounded-2xl p-5">
          <h2 className="mb-2 font-bold">Conductor legend</h2>
          <ul className="space-y-1.5">
            {diagram.legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2 text-sm">
                <span
                  className="border-base-content/50 inline-block h-2.5 w-10 shrink-0 rounded-full border-2"
                  style={{ backgroundColor: l.color }}
                  aria-hidden
                />
                <span><strong>{l.label}</strong> — {l.meaning}</span>
              </li>
            ))}
          </ul>
        </section>

        <Markdown body={diagram.body} />

        <section className="bg-warning/10 border-warning/40 rounded-2xl border p-5">
          <h2 className="mb-2 font-bold">⚠️ Common mistakes</h2>
          <ul className="list-inside list-disc space-y-1.5">
            {diagram.mistakes.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </section>

        {(procedure || diagram.relatedTerms?.length) && (
          <section className="bg-base-200 rounded-2xl p-5">
            <h2 className="mb-3 font-bold">Keep going</h2>
            <div className="flex flex-wrap gap-2">
              {procedure && (
                <Link to={`/wireguide?procedure=${procedure.id}`} className="btn btn-primary btn-sm rounded-full">
                  🛠️ {procedure.title}
                </Link>
              )}
              <TermLinks ids={diagram.relatedTerms} />
            </div>
          </section>
        )}
        <Disclaimer compact />
      </article>
    );
  }

  if (scenario) {
    return (
      <article className="mx-auto max-w-3xl space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Junction', to: '/junction' },
            { label: scenario.title },
          ]}
        />
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">🧭 {scenario.title}</h1>
          <p className="text-base-content/70 text-lg">{scenario.summary}</p>
          <span className="text-base-content/50 text-sm">Reviewed {scenario.lastReviewed}</span>
        </header>
        <Markdown body={scenario.body} />
        <section className="bg-base-200 rounded-2xl p-5">
          <h2 className="mb-3 font-bold">Keep going</h2>
          <div className="flex flex-wrap gap-2">
            {scenario.relatedDiagrams?.map((did) => {
              const d = DIAGRAMS.find((x) => x.id === did);
              return d ? (
                <Link key={did} to={`/junction?diagram=${did}`} className="btn btn-primary btn-sm rounded-full">
                  🔀 {d.title}
                </Link>
              ) : null;
            })}
            {scenario.relatedProcedures?.map((pid) => {
              const p = PROCEDURES.find((x) => x.id === pid);
              return p ? (
                <Link key={pid} to={`/wireguide?procedure=${pid}`} className="btn btn-outline btn-sm rounded-full">
                  🛠️ {p.title}
                </Link>
              ) : null;
            })}
            <TermLinks ids={scenario.relatedTerms} />
          </div>
        </section>
        <Disclaimer compact />
      </article>
    );
  }

  const symbols = BLUEPRINT_SYMBOLS.filter(
    (s) =>
      !symbolQuery.trim() ||
      `${s.name} ${s.meaning} ${s.category}`.toLowerCase().includes(symbolQuery.trim().toLowerCase()),
  );

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black">🔀 Junction</h1>
        <p className="text-base-content/70 mt-1">
          Interactive wiring diagrams — flip the switches and watch the circuit
          respond — plus blueprint symbols and real-world scenarios.
        </p>
      </header>

      <section aria-label="Wiring diagrams">
        <h2 className="mb-3 text-lg font-bold">Wiring diagrams</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {DIAGRAMS.map((d) => (
            <button
              key={d.id}
              onClick={() => setParams({ diagram: d.id })}
              className="card bg-base-200 border-base-300 hover:border-primary/60 border text-left transition-colors"
            >
              <div className="card-body p-5">
                <h3 className="card-title text-base leading-snug">{d.title}</h3>
                <p className="text-base-content/70 text-sm">{d.summary}</p>
                <span className="badge badge-primary badge-sm w-fit capitalize">{d.difficulty}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Scenario walkthroughs">
        <h2 className="mb-3 text-lg font-bold">🧭 Scenario walkthroughs</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => setParams({ scenario: s.id })}
              className="card bg-base-200 border-base-300 hover:border-primary/60 border text-left transition-colors"
            >
              <div className="card-body p-5">
                <h3 className="card-title text-base leading-snug">{s.title}</h3>
                <p className="text-base-content/70 text-sm">{s.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Blueprint symbol decoder">
        <h2 className="mb-1 text-lg font-bold">📐 Blueprint symbol decoder</h2>
        <p className="text-base-content/70 mb-3 text-sm">
          Common electrical plan symbols. Conventions vary by firm — always check
          the drawing&apos;s own legend first.
        </p>
        <label className="input input-bordered mb-3 flex w-full max-w-md items-center gap-2 rounded-full">
          <span aria-hidden>🔍</span>
          <input
            className="grow"
            type="search"
            placeholder="Filter symbols…"
            value={symbolQuery}
            onChange={(e) => setSymbolQuery(e.target.value)}
            aria-label="Filter blueprint symbols"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          {symbols.map((s) => (
            <div key={s.id} className="card bg-base-200 border-base-300 border">
              <div className="card-body flex-row items-center gap-4 p-4">
                <SymbolGlyph glyph={s.glyph} />
                <div>
                  <h3 className="font-bold">{s.name}</h3>
                  <span className="badge badge-ghost badge-sm">{s.category}</span>
                  <p className="text-base-content/70 mt-1 text-sm">{s.meaning}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {symbols.length === 0 && <p className="text-base-content/60">No symbols match “{symbolQuery}”.</p>}
      </section>

      <Disclaimer compact />
    </div>
  );
}
