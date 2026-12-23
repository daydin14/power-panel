import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { marked } from 'marked';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Disclaimer } from '../components/Logo';
import { LOTO_STEPS, METER_GUIDES, PPE_ARTICLE, TROUBLE_TREES } from '../content/grounded';
import { PROCEDURES } from '../content/procedures';
import { termById } from '../content/glossary';
import type { Article, TroubleTree } from '../lib/types';
import { useAppStore } from '../stores/appStore';

function Markdown({ body }: { body: string }) {
  const html = useMemo(() => marked.parse(body) as string, [body]);
  return <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />;
}

const SEVERITY_STYLE: Record<string, string> = {
  info: 'bg-info/10 border-info/40',
  caution: 'bg-warning/10 border-warning/50',
  danger: 'bg-error/10 border-error/60',
};
const SEVERITY_LABEL: Record<string, string> = {
  info: 'ℹ️ Likely manageable',
  caution: '⚠️ Proceed carefully',
  danger: '🛑 Stop — danger signs',
};

function TreeRunner({ tree }: { tree: TroubleTree }) {
  const [history, setHistory] = useState<string[]>([tree.root]);
  const nodeId = history[history.length - 1];
  const node = tree.nodes[nodeId];

  return (
    <div className="space-y-4">
      {history.length > 1 && (
        <div className="flex gap-2">
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setHistory((h) => h.slice(0, -1))}
          >
            ← Back one question
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => setHistory([tree.root])}>
            ↺ Start over
          </button>
        </div>
      )}

      {node?.kind === 'question' && (
        <section className="bg-base-200 rounded-2xl p-5" aria-label="Troubleshooting question">
          <h2 className="text-lg font-bold">{node.prompt}</h2>
          {node.help && <p className="text-base-content/70 mt-1 text-sm">{node.help}</p>}
          <div className="mt-4 grid gap-2">
            {node.options.map((opt) => (
              <button
                key={opt.label}
                className="btn btn-outline h-auto justify-start py-3 text-left whitespace-normal"
                onClick={() => setHistory((h) => [...h, opt.next])}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {node?.kind === 'result' && (
        <section
          className={`rounded-2xl border-2 p-5 ${SEVERITY_STYLE[node.severity]}`}
          aria-label="Troubleshooting result"
        >
          <span className="badge badge-outline">{SEVERITY_LABEL[node.severity]}</span>
          <h2 className="mt-2 text-xl font-black">{node.title}</h2>
          <h3 className="mt-4 font-bold">Likely causes</h3>
          <ul className="list-inside list-disc space-y-1">
            {node.causes.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <h3 className="mt-4 font-bold">Safe next steps</h3>
          <ol className="list-inside list-decimal space-y-1">
            {node.nextSteps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <div className="bg-base-100/70 mt-4 rounded-xl p-4">
            <h3 className="font-bold">📞 When to call a pro</h3>
            <p className="mt-1 text-sm">{node.callPro}</p>
          </div>
        </section>
      )}
    </div>
  );
}

function ArticleSection({ article }: { article: Article }) {
  return (
    <article className="bg-base-200 rounded-2xl p-5">
      <h2 className="text-xl font-black">{article.title}</h2>
      <p className="text-base-content/70 mt-1">{article.summary}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="badge badge-primary badge-sm capitalize">{article.difficulty}</span>
        {article.tags.map((t) => (
          <span key={t} className="badge badge-ghost badge-sm">{t}</span>
        ))}
      </div>
      <Markdown body={article.body} />
      {article.relatedTerms?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {article.relatedTerms.map((tid) => {
            const term = termById(tid);
            return term ? (
              <Link key={tid} to={`/spark-notes/${tid}`} className="btn btn-outline btn-sm rounded-full">
                ✦ {term.term}
              </Link>
            ) : null;
          })}
        </div>
      ) : null}
    </article>
  );
}

export function GroundedPage() {
  const [params, setParams] = useSearchParams();
  const lotoDone = useAppStore((s) => s.data.lotoDone);
  const toggleLotoStep = useAppStore((s) => s.toggleLotoStep);
  const resetLoto = useAppStore((s) => s.resetLoto);
  const addRecent = useAppStore((s) => s.addRecent);

  const tree = TROUBLE_TREES.find((t) => t.id === params.get('tree'));

  useEffect(() => {
    if (tree) {
      addRecent({ kind: 'tree', id: tree.id, title: tree.title, path: `/grounded?tree=${tree.id}` });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tree?.id]);

  if (tree) {
    return (
      <article className="mx-auto max-w-3xl space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Grounded', to: '/grounded' },
            { label: tree.title },
          ]}
        />
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">⏚ {tree.title}</h1>
          <p className="text-base-content/70 text-lg">{tree.summary}</p>
          <p className="bg-warning/10 border-warning/40 rounded-xl border p-3 text-sm font-semibold">
            🦺 Before you start: if you smell burning, see sparks or scorch marks,
            or feel a hot cover plate — stop, turn the breaker off if you can do
            it safely, and call a licensed electrician. Fire = 911.
          </p>
        </header>
        <TreeRunner tree={tree} />
        {(tree.relatedProcedures?.length || tree.relatedTerms?.length) && (
          <section className="bg-base-200 rounded-2xl p-5">
            <h2 className="mb-3 font-bold">Keep going</h2>
            <div className="flex flex-wrap gap-2">
              {tree.relatedProcedures?.map((pid) => {
                const p = PROCEDURES.find((x) => x.id === pid);
                return p ? (
                  <Link key={pid} to={`/wireguide?procedure=${pid}`} className="btn btn-primary btn-sm rounded-full">
                    🛠️ {p.title}
                  </Link>
                ) : null;
              })}
              {tree.relatedTerms?.map((tid) => {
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
    );
  }

  const lotoCount = LOTO_STEPS.filter((s) => lotoDone[s.id]).length;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black">⏚ Grounded</h1>
        <p className="text-base-content/70 mt-1">
          Troubleshooting decision trees, meter guides, lockout/tagout, and PPE —
          the “stay alive and find the fault” section.
        </p>
      </header>

      <section aria-label="Troubleshooting trees">
        <h2 className="mb-3 text-lg font-bold">🔍 Troubleshooting — start with the symptom</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TROUBLE_TREES.map((t) => (
            <button
              key={t.id}
              onClick={() => setParams({ tree: t.id })}
              className="card bg-base-200 border-base-300 hover:border-primary/60 border text-left transition-colors"
            >
              <div className="card-body p-5">
                <h3 className="card-title text-base leading-snug">{t.title}</h3>
                <p className="text-base-content/70 text-sm">{t.symptom}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Lockout tagout checklist" className="bg-error/10 border-error/40 rounded-2xl border p-5">
        <div className="mb-1 flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-bold">🔒 Lockout / tagout (LOTO)</h2>
          <progress
            className="progress progress-error w-36"
            value={lotoCount}
            max={LOTO_STEPS.length}
            aria-label={`${lotoCount} of ${LOTO_STEPS.length} LOTO steps done`}
          />
          <span className="text-sm">{lotoCount}/{LOTO_STEPS.length}</span>
          {lotoCount > 0 && (
            <button className="btn btn-ghost btn-xs" onClick={() => resetLoto()}>
              Reset
            </button>
          )}
        </div>
        <p className="text-base-content/70 mb-3 text-sm">
          De-energized work is the goal. Walk every step, in order, every time —
          especially live-dead-live with your meter.
        </p>
        <ol className="space-y-2">
          {LOTO_STEPS.map((step, i) => (
            <li key={step.id} className={`bg-base-100/70 rounded-xl p-3 ${lotoDone[step.id] ? 'opacity-60' : ''}`}>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  className="checkbox checkbox-error mt-0.5 shrink-0"
                  checked={!!lotoDone[step.id]}
                  onChange={() => toggleLotoStep(step.id)}
                  aria-label={`LOTO step ${i + 1}`}
                />
                <span>
                  <span className="font-semibold">{i + 1}. {step.label}</span>
                  {step.note && (
                    <span className="text-base-content/70 block text-sm">{step.note}</span>
                  )}
                </span>
              </label>
            </li>
          ))}
        </ol>
        {lotoCount === LOTO_STEPS.length && (
          <p className="bg-success/15 border-success/40 mt-3 rounded-xl border p-3 font-semibold">
            ✅ Locked, tagged, and verified dead. Now the work can start.
          </p>
        )}
      </section>

      <section aria-label="Meter guides" className="space-y-4">
        <h2 className="text-lg font-bold">🎛️ Meter guides — what each tool can and can&apos;t prove</h2>
        {METER_GUIDES.map((a) => <ArticleSection key={a.id} article={a} />)}
      </section>

      <section aria-label="PPE and arc flash">
        <h2 className="mb-3 text-lg font-bold">🦺 PPE &amp; arc-flash basics</h2>
        <ArticleSection article={PPE_ARTICLE} />
      </section>

      <Disclaimer compact />
    </div>
  );
}
