import { Link } from 'react-router-dom';
import { Disclaimer, Logo } from '../components/Logo';
import { GlobalSearch } from '../components/Shell';
import { SECTIONS } from '../content/sections';
import { dateKey, displayStreak } from '../lib/dates';
import { useAppStore } from '../stores/appStore';

export function Home() {
  const recents = useAppStore((s) => s.data.recents);
  const progress = useAppStore((s) => s.data.progress);
  const dailyDone = progress.dailyDrill.date === dateKey();
  const streak = displayStreak(progress.streak);
  const tiers = ['Learn', 'Field Tools'] as const;

  return (
    <div className="space-y-8">
      <section className="blueprint-grid border-base-300 rounded-3xl border px-5 py-8 text-center sm:py-10">
        <Logo size="lg" />
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          Dave&apos;s Power Panel
        </h1>
        <p className="text-base-content/70 mx-auto mt-2 max-w-xl">
          The handbook, field tools, and learning platform for electricians —
          plain English, NEC-referenced, and it works offline on the job site.
        </p>
        <div className="mx-auto mt-5 max-w-xl">
          <GlobalSearch />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm">
          <Link to="/load-calc/voltage-drop" className="btn btn-primary btn-sm rounded-full">
            🧮 Voltage drop calc
          </Link>
          <Link to="/ohmbook/grounding-vs-bonding" className="btn btn-outline btn-sm rounded-full">
            ⏚ Grounding vs bonding
          </Link>
          <Link to="/spark-notes" className="btn btn-outline btn-sm rounded-full">
            ✦ Browse the glossary
          </Link>
        </div>
      </section>

      <section className="card bg-base-200 border-primary/40 border" aria-label="Daily drill">
        <div className="card-body flex-row flex-wrap items-center gap-4 p-5">
          <span className="text-4xl" aria-hidden>⚡</span>
          <div className="min-w-52 flex-1">
            <h2 className="card-title">
              Daily Drill{' '}
              {streak > 0 && <span className="badge badge-warning">🔥 {streak}-day streak</span>}
            </h2>
            <p className="text-base-content/70 text-sm">
              {dailyDone
                ? `Done for today — ${progress.dailyDrill.correct}/${progress.dailyDrill.total}. Tomorrow's five questions are already waiting.`
                : 'Five questions from Circuit Academy. Two minutes, every day, keeps the trade sharp.'}
            </p>
          </div>
          <Link to="/circuit-academy?mode=daily" className="btn btn-primary">
            {dailyDone ? 'Replay drill' : 'Start drill'}
          </Link>
        </div>
      </section>

      {recents.length > 0 && (
        <section aria-label="Continue where you left off">
          <h2 className="mb-3 text-lg font-bold">Continue where you left off</h2>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {recents.map((r) => (
              <Link
                key={r.path}
                to={r.path}
                className="card bg-base-200 hover:bg-base-300 min-w-52 shrink-0 transition-colors"
              >
                <div className="card-body p-4">
                  <span className="badge badge-sm badge-outline capitalize">{r.kind}</span>
                  <span className="line-clamp-2 font-semibold">{r.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {tiers.map((tier) => (
        <section key={tier} aria-label={tier}>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
            {tier === 'Learn' ? '📚' : '🧰'} {tier}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {SECTIONS.filter((s) => s.tier === tier).map((s) => (
              <Link
                key={s.id}
                to={`/${s.id}`}
                className="card bg-base-200 border-base-300 hover:border-primary/60 border transition-colors"
              >
                <div className="card-body p-5">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl" aria-hidden>
                      {s.icon}
                    </span>
                    <div>
                      <h3 className="card-title text-lg">{s.name}</h3>
                      <p className="text-base-content/70 text-sm">{s.tagline}</p>
                    </div>
                    {s.phase > 2 && (
                      <span className="badge badge-warning badge-sm ml-auto shrink-0">
                        Phase {s.phase}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <footer className="space-y-2 pt-2">
        <Disclaimer />
        <p className="text-base-content/50 text-xs">
          Phase 2 · v0.2.0 · Built in phases, one pull request per phase. Your
          data stays in your browser — export it anytime from Settings.
        </p>
      </footer>
    </div>
  );
}
