import { Link } from 'react-router-dom';
import { Disclaimer, Logo } from '../components/Logo';
import { GlobalSearch } from '../components/Shell';
import { SECTIONS } from '../content/sections';
import { allFlashcards } from '../lib/academy';
import { dateKey, displayStreak } from '../lib/dates';
import { useAppStore } from '../stores/appStore';

export function Home() {
  const recents = useAppStore((s) => s.data.recents);
  const bookmarks = useAppStore((s) => s.data.bookmarks);
  const progress = useAppStore((s) => s.data.progress);
  const dailyDone = progress.dailyDrill.date === dateKey();
  const streak = displayStreak(progress.streak);
  const cards = allFlashcards();
  const known = cards.filter((c) => progress.flashcardMastery[c.id] === 'known').length;
  const quizzes = progress.quizAttempts.length;
  const tiers = ['Learn', 'Field Tools'] as const;

  return (
    <div className="space-y-8">
      <section className="blueprint-grid border-base-300 home-enter rounded-3xl border px-5 py-8 text-center sm:py-10">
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
          <Link to="/load-calc/voltage-drop" viewTransition className="btn btn-primary btn-sm rounded-full">
            🧮 Voltage drop calc
          </Link>
          <Link to="/ohmbook/grounding-vs-bonding" viewTransition className="btn btn-outline btn-sm rounded-full">
            ⏚ Grounding vs bonding
          </Link>
          <Link to="/spark-notes" viewTransition className="btn btn-outline btn-sm rounded-full">
            ✦ Browse the glossary
          </Link>
        </div>
      </section>

      <section aria-label="Study stats" className="home-enter">
        <div className="stats stats-vertical bg-base-200 sm:stats-horizontal w-full shadow">
          <div className="stat">
            <div className="stat-title">🔥 Streak</div>
            <div className="stat-value text-3xl">
              {streak > 0 ? (
                <span className="streak-pulse inline-block">{streak}</span>
              ) : (
                streak
              )}
            </div>
            <div className="stat-desc">day{streak === 1 ? '' : 's'} · longest {progress.streak.longest}</div>
          </div>
          <div className="stat">
            <div className="stat-title">❓ Quizzes</div>
            <div className="stat-value text-3xl">{quizzes}</div>
            <div className="stat-desc">
              {dailyDone
                ? `Daily drill ${progress.dailyDrill.correct}/${progress.dailyDrill.total}`
                : 'Daily drill still open'}
            </div>
          </div>
          <div className="stat">
            <div className="stat-title">🃏 Flashcards</div>
            <div className="stat-value text-3xl">{known}</div>
            <div className="stat-desc">of {cards.length} mastered</div>
          </div>
        </div>
      </section>

      <section className="card bg-base-200 border-primary/40 home-enter border" aria-label="Daily drill">
        <div className="card-body flex-row flex-wrap items-center gap-4 p-5">
          <span className="text-4xl" aria-hidden>⚡</span>
          <div className="min-w-52 flex-1">
            <h2 className="card-title">
              Daily Drill{' '}
              {streak > 0 && (
                <span className="badge badge-warning streak-pulse">🔥 {streak}-day streak</span>
              )}
            </h2>
            <p className="text-base-content/70 text-sm">
              {dailyDone
                ? `Done for today — ${progress.dailyDrill.correct}/${progress.dailyDrill.total}. Tomorrow's five questions are already waiting.`
                : 'Five questions from Circuit Academy. Two minutes, every day, keeps the trade sharp.'}
            </p>
          </div>
          <Link to="/circuit-academy?mode=daily" viewTransition className="btn btn-primary">
            {dailyDone ? 'Replay drill' : 'Start drill'}
          </Link>
        </div>
      </section>

      {bookmarks.length > 0 && (
        <section aria-label="Bookmarks" className="home-enter">
          <h2 className="mb-3 text-lg font-bold">★ Bookmarks</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {bookmarks.map((b) => (
              <Link
                key={`${b.kind}-${b.id}`}
                to={b.path}
                viewTransition
                className="card bg-base-200 border-base-300 lift-card border"
              >
                <div className="card-body p-4">
                  <span className="badge badge-sm badge-outline capitalize">{b.kind}</span>
                  <span className="font-semibold">{b.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {recents.length > 0 && (
        <section aria-label="Continue where you left off" className="home-enter">
          <h2 className="mb-3 text-lg font-bold">Continue where you left off</h2>
          <div className="scroll-strip flex gap-2 overflow-x-auto pb-1">
            {recents.map((r) => (
              <Link
                key={r.path}
                to={r.path}
                viewTransition
                className="card bg-base-200 hover:bg-base-300 lift-card min-w-52 shrink-0"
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
            {SECTIONS.filter((s) => s.tier === tier).map((s, i) => (
              <Link
                key={s.id}
                to={`/${s.id}`}
                viewTransition
                className="card bg-base-200 border-base-300 lift-card home-enter border"
                style={{ animationDelay: `${80 + i * 45}ms` }}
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
                    <span className="badge badge-ghost badge-sm ml-auto shrink-0">
                      {s.countLabel}
                    </span>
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
          v0.5.0 · All nine sections live · Built in phases, one pull request per phase. Your
          data stays in your browser — export it anytime from Settings.
        </p>
      </footer>
    </div>
  );
}
