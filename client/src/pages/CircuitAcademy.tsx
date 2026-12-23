import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  GAMES,
  allFlashcards,
  dailyDrillQuestions,
  dateKey,
  displayStreak,
  flashcardCategories,
  fractionLabel,
  scoreAttempt,
  selectQuestions,
  shuffle,
  topicAccuracy,
  type AnsweredQuestion,
  type GameId,
  type GameQuestion,
} from '../lib/academy';
import { QUESTIONS, QUIZ_TOPICS, type QuizQuestion, type QuizTopic } from '../content/questions';
import type { Difficulty } from '../lib/types';
import { useAppStore } from '../stores/appStore';
import { MockExam } from './MockExam';

type Mode = 'home' | 'quiz' | 'mock' | 'flashcards' | 'games' | 'dashboard';

const topicLabel = (id: string) => QUIZ_TOPICS.find((t) => t.id === id)?.label ?? id;

export function CircuitAcademyPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<Mode>(params.get('mode') === 'daily' ? 'quiz' : 'home');
  const [daily, setDaily] = useState(params.get('mode') === 'daily');
  const progress = useAppStore((s) => s.data.progress);
  const streak = displayStreak(progress.streak);
  const dailyDone = progress.dailyDrill.date === dateKey();

  const tabs: { id: Mode; label: string }[] = [
    { id: 'home', label: '🎓 Academy' },
    { id: 'quiz', label: '❓ Quizzes' },
    { id: 'mock', label: '📝 Mock exam' },
    { id: 'flashcards', label: '🃏 Flashcards' },
    { id: 'games', label: '🎮 Games' },
    { id: 'dashboard', label: '📈 Progress' },
  ];

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black">🎓 Circuit Academy</h1>
          <p className="text-base-content/70">
            Quizzes, flashcards, and games — every answer explained, because
            the explanation is where the learning happens.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="badge badge-warning badge-lg streak-pulse" title="Daily study streak">
            🔥 {streak}-day streak
          </span>
          <span className="badge badge-outline badge-lg">
            {QUESTIONS.length} questions
          </span>
        </div>
      </header>

      <div className="tabs tabs-boxed w-fit max-w-full flex-wrap" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            className={`tab ${mode === t.id ? 'tab-active' : ''}`}
            aria-selected={mode === t.id}
            onClick={() => {
              setMode(t.id);
              if (t.id !== 'quiz') setDaily(false);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === 'home' && (
        <AcademyHome
          dailyDone={dailyDone}
          onDaily={() => {
            setDaily(true);
            setMode('quiz');
          }}
          go={setMode}
        />
      )}
      {mode === 'quiz' && <QuizRunner daily={daily} key={daily ? 'daily' : 'quiz'} />}
      {mode === 'mock' && <MockExam />}
      {mode === 'flashcards' && <Flashcards />}
      {mode === 'games' && <Games />}
      {mode === 'dashboard' && <Dashboard />}
    </div>
  );
}

function AcademyHome({
  dailyDone,
  onDaily,
  go,
}: {
  dailyDone: boolean;
  onDaily: () => void;
  go: (m: Mode) => void;
}) {
  const progress = useAppStore((s) => s.data.progress);
  const cards = useMemo(allFlashcards, []);
  const known = cards.filter((c) => progress.flashcardMastery[c.id] === 'known').length;
  return (
    <div className="space-y-4">
      <section className="card bg-base-200 border-primary/40 border">
        <div className="card-body flex-row flex-wrap items-center gap-4 p-5">
          <span className="text-4xl" aria-hidden>⚡</span>
          <div className="min-w-52 flex-1">
            <h2 className="card-title">Daily Drill</h2>
            <p className="text-base-content/70 text-sm">
              {dailyDone
                ? `Done for today — you scored ${progress.dailyDrill.correct}/${progress.dailyDrill.total}. Come back tomorrow to keep the streak alive.`
                : 'Five questions, same set all day. Two minutes that keep the streak alive.'}
            </p>
          </div>
          <button className="btn btn-primary" onClick={onDaily}>
            {dailyDone ? 'Replay today’s drill' : 'Start today’s drill'}
          </button>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        <button className="card bg-base-200 hover:bg-base-300 text-left transition-colors" onClick={() => go('quiz')}>
          <div className="card-body p-5">
            <span className="text-3xl" aria-hidden>❓</span>
            <h3 className="card-title">Quiz drills</h3>
            <p className="text-base-content/70 text-sm">
              By topic or difficulty, or timed mode against the clock.
            </p>
          </div>
        </button>
        <button className="card bg-base-200 hover:bg-base-300 text-left transition-colors" onClick={() => go('flashcards')}>
          <div className="card-body p-5">
            <span className="text-3xl" aria-hidden>🃏</span>
            <h3 className="card-title">Flashcards</h3>
            <p className="text-base-content/70 text-sm">
              {known} of {cards.length} mastered. Glossary + formula cards.
            </p>
          </div>
        </button>
        <button className="card bg-base-200 hover:bg-base-300 text-left transition-colors" onClick={() => go('games')}>
          <div className="card-body p-5">
            <span className="text-3xl" aria-hidden>🎮</span>
            <h3 className="card-title">Games</h3>
            <p className="text-base-content/70 text-sm">
              Tape measure, wire colors, gauge ↔ breaker.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------- quiz

interface QuizRun {
  questions: QuizQuestion[];
  mode: 'topic' | 'timed' | 'daily' | 'mixed';
  topic?: string;
  secondsPerQuestion?: number;
}

function QuizRunner({ daily }: { daily: boolean }) {
  const recordAttempt = useAppStore((s) => s.recordAttempt);
  const completeDailyDrill = useAppStore((s) => s.completeDailyDrill);
  const [topic, setTopic] = useState<QuizTopic | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [count, setCount] = useState(10);
  const [timed, setTimed] = useState(false);
  const [run, setRun] = useState<QuizRun | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnsweredQuestion[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const recorded = useRef(false);

  const start = (r: QuizRun) => {
    recorded.current = false;
    setRun(r);
    setIndex(0);
    setAnswers([]);
    setChosen(null);
    setSecondsLeft(r.secondsPerQuestion ?? null);
  };

  useEffect(() => {
    if (daily && !run) {
      start({ questions: dailyDrillQuestions(), mode: 'daily' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daily]);

  const current = run?.questions[index];
  const finished = run !== null && index >= run.questions.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!run || finished || chosen !== null) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) setChosen(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [run, finished, chosen]);

  useEffect(() => {
    if (!run || finished || chosen !== null || secondsLeft === null) return;
    if (secondsLeft <= 0) {
      setChosen(-1);
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => (s === null ? null : s - 1)), 1000);
    return () => clearTimeout(t);
  }, [run, finished, chosen, secondsLeft]);

  useEffect(() => {
    if (finished && run && !recorded.current) {
      recorded.current = true;
      const attempt = scoreAttempt(run.mode, answers, run.topic);
      recordAttempt(attempt);
      if (run.mode === 'daily') completeDailyDrill(attempt.correct, attempt.total);
    }
  }, [finished, run, answers, recordAttempt, completeDailyDrill]);

  if (!run) {
    return (
      <section className="card bg-base-200">
        <div className="card-body space-y-4 p-5">
          <h2 className="card-title">Set up a drill</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="form-control">
              <span className="label-text mb-1 font-semibold">Topic</span>
              <select
                className="select select-bordered"
                value={topic}
                onChange={(e) => setTopic(e.target.value as QuizTopic | 'all')}
              >
                <option value="all">All topics (mixed)</option>
                {QUIZ_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.icon} {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-control">
              <span className="label-text mb-1 font-semibold">Difficulty</span>
              <select
                className="select select-bordered"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
              >
                <option value="all">All levels</option>
                <option value="apprentice">Apprentice</option>
                <option value="journeyman">Journeyman</option>
                <option value="master">Master</option>
              </select>
            </label>
            <label className="form-control">
              <span className="label-text mb-1 font-semibold">Questions</span>
              <select
                className="select select-bordered"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              >
                {[5, 10, 15, 20].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="label cursor-pointer justify-start gap-3">
            <input
              type="checkbox"
              className="toggle toggle-primary"
              checked={timed}
              onChange={(e) => setTimed(e.target.checked)}
            />
            <span>
              <strong>Timed mode</strong> — 30 seconds per question, like exam day.
            </span>
          </label>
          <button
            className="btn btn-primary w-fit"
            onClick={() =>
              start({
                questions: selectQuestions({ topic, difficulty, count }),
                mode: timed ? 'timed' : topic === 'all' ? 'mixed' : 'topic',
                topic: topic === 'all' ? undefined : topic,
                secondsPerQuestion: timed ? 30 : undefined,
              })
            }
          >
            Start drill →
          </button>
        </div>
      </section>
    );
  }

  if (finished) {
    const attempt = scoreAttempt(run.mode, answers, run.topic);
    const pct = attempt.total ? Math.round((attempt.correct / attempt.total) * 100) : 0;
    return (
      <section className="card bg-base-200">
        <div className="card-body space-y-4 p-5">
          <h2 className="card-title text-2xl">
            {pct >= 90 ? '🏆' : pct >= 70 ? '⚡' : '🔧'} {attempt.correct}/{attempt.total} — {pct}%
          </h2>
          <p className="text-base-content/70">
            {run.mode === 'daily'
              ? 'Daily drill complete. Streak fed — see you tomorrow.'
              : pct >= 70
                ? 'Solid. Review the misses below and the explanations will stick.'
                : 'Every miss below is a lesson with an explanation attached. Run it again.'}
          </p>
          <div className="space-y-3">
            {answers.map((a, i) => {
              const ok = a.chosenIndex === a.question.answerIndex;
              return (
                <div key={i} className={`rounded-xl border p-3 ${ok ? 'border-success/50' : 'border-error/50'}`}>
                  <p className="font-semibold">
                    {ok ? '✓' : '✗'} {a.question.question}
                  </p>
                  {!ok && (
                    <p className="text-sm">
                      You said:{' '}
                      <span className="text-error">
                        {a.chosenIndex === -1 ? '⏱ timed out' : a.question.choices[a.chosenIndex]}
                      </span>{' '}
                      · Correct:{' '}
                      <span className="text-success font-semibold">
                        {a.question.choices[a.question.answerIndex]}
                      </span>
                    </p>
                  )}
                  <p className="text-base-content/70 mt-1 text-sm">{a.question.explanation}</p>
                  {a.question.necRef && (
                    <span className="badge badge-outline badge-sm mt-1">{a.question.necRef}</span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary btn-sm" onClick={() => setRun(null)}>
              New drill
            </button>
            <Link to="/circuit-academy" className="btn btn-outline btn-sm" onClick={() => setRun(null)}>
              Academy home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!current) return null;
  const revealed = chosen !== null;
  return (
    <section className="card bg-base-200">
      <div className="card-body space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="badge badge-primary">
            {index + 1} / {run.questions.length}
          </span>
          <span className="badge badge-outline">{topicLabel(current.topic)}</span>
          <span className="badge badge-outline capitalize">{current.difficulty}</span>
          {secondsLeft !== null && !revealed && (
            <span className={`badge ml-auto ${secondsLeft <= 5 ? 'badge-error' : 'badge-warning'}`}>
              ⏱ {secondsLeft}s
            </span>
          )}
        </div>
        <progress
          className="progress progress-primary w-full"
          value={index}
          max={run.questions.length}
        />
        <h2 className="text-xl font-bold">{current.question}</h2>
        <div className="grid gap-2">
          {current.choices.map((choice, i) => {
            const isAnswer = i === current.answerIndex;
            const isChosen = i === chosen;
            return (
              <button
                key={i}
                tabIndex={revealed ? -1 : 0}
                onClick={() => {
                  if (!revealed) setChosen(i);
                }}
                className={`btn h-auto justify-start whitespace-normal py-3 text-left ${
                  revealed && isAnswer
                    ? 'choice-correct pointer-events-none ring-2 ring-success ring-offset-2 ring-offset-base-200'
                    : revealed && isChosen
                      ? 'choice-wrong pointer-events-none ring-2 ring-error ring-offset-2 ring-offset-base-200'
                      : revealed
                        ? 'choice-other pointer-events-none'
                        : 'btn-outline'
                }`}
              >
                <span className="font-black">{'ABCD'[i]}.</span> {choice}
                {revealed && isAnswer && <span className="ml-auto">✓</span>}
                {revealed && isChosen && !isAnswer && <span className="ml-auto">✗</span>}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="bg-base-100 space-y-2 rounded-xl p-4">
            <p className="font-semibold">
              {chosen === current.answerIndex
                ? '✓ Correct!'
                : chosen === -1
                  ? '⏱ Time’s up.'
                  : '✗ Not quite.'}
            </p>
            <p className="text-base-content/80">{current.explanation}</p>
            {current.necRef && <span className="badge badge-outline badge-sm">{current.necRef}</span>}
            <div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setAnswers((a) => [...a, { question: current, chosenIndex: chosen }]);
                  setChosen(null);
                  setIndex((i) => i + 1);
                  setSecondsLeft(run.secondsPerQuestion ?? null);
                }}
              >
                {index + 1 >= run.questions.length ? 'See results →' : 'Next question →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// --------------------------------------------------------------- flashcards

function Flashcards() {
  const mastery = useAppStore((s) => s.data.progress.flashcardMastery);
  const setMastery = useAppStore((s) => s.setFlashcardMastery);
  const all = useMemo(allFlashcards, []);
  const categories = useMemo(() => flashcardCategories(all), [all]);
  const [category, setCategory] = useState('all');
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [deck, setDeck] = useState(() => shuffle(all));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const rebuild = (cat: string, learningOnly: boolean) => {
    const pool = all.filter(
      (c) =>
        (cat === 'all' || c.category === cat) &&
        (!learningOnly || mastery[c.id] !== 'known'),
    );
    setDeck(shuffle(pool));
    setIndex(0);
    setFlipped(false);
  };

  const card = deck[index];
  const knownCount = all.filter((c) => mastery[c.id] === 'known').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <select
          className="select select-bordered select-sm"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            rebuild(e.target.value, onlyLearning);
          }}
          aria-label="Flashcard category"
        >
          <option value="all">All categories ({all.length})</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label className="label cursor-pointer gap-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary checkbox-sm"
            checked={onlyLearning}
            onChange={(e) => {
              setOnlyLearning(e.target.checked);
              rebuild(category, e.target.checked);
            }}
          />
          <span className="text-sm">Still learning only</span>
        </label>
        <button className="btn btn-outline btn-sm" onClick={() => rebuild(category, onlyLearning)}>
          🔀 Shuffle
        </button>
        <span className="badge badge-success badge-outline ml-auto">
          {knownCount}/{all.length} mastered
        </span>
      </div>

      {!card ? (
        <div className="card bg-base-200">
          <div className="card-body p-8 text-center">
            <p className="text-4xl" aria-hidden>🏆</p>
            <p className="font-bold">Deck cleared!</p>
            <p className="text-base-content/70 text-sm">
              Nothing left in this filter. Uncheck “still learning only” to review everything.
            </p>
          </div>
        </div>
      ) : (
        <>
          <button
            className="flip-scene w-full text-left"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? 'Show front of card' : 'Flip card to see answer'}
          >
            <div className={`flip-card card bg-base-200 border-base-300 w-full border ${flipped ? 'is-flipped' : ''}`}>
              <div className="flip-face flip-front card-body min-h-56 items-center justify-center space-y-3 p-6 text-center">
                <span className="badge badge-outline badge-sm">{card.category}</span>
                <p className="text-2xl font-black">{card.front}</p>
                <p className="text-base-content/50 text-sm">Tap to flip</p>
              </div>
              <div className="flip-face flip-back card-body min-h-56 items-center justify-center space-y-3 p-6 text-center">
                <span className="badge badge-outline badge-sm">{card.category}</span>
                <p className="text-base-content/60 font-semibold">{card.front}</p>
                <p className="max-w-xl text-lg">{card.back}</p>
                {card.necRef && <span className="badge badge-outline badge-sm">{card.necRef}</span>}
              </div>
            </div>
          </button>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              className="btn btn-outline btn-sm"
              disabled={index === 0}
              onClick={() => {
                setIndex((i) => i - 1);
                setFlipped(false);
              }}
            >
              ← Prev
            </button>
            <span className="text-base-content/60 text-sm">
              {index + 1} / {deck.length}
              {mastery[card.id] === 'known' && ' · ✓ known'}
              {mastery[card.id] === 'learning' && ' · still learning'}
            </span>
            <button
              className="btn btn-warning btn-sm"
              onClick={() => {
                setMastery(card.id, 'learning');
                setFlipped(false);
                setIndex((i) => Math.min(i + 1, deck.length - 1));
              }}
            >
              Still learning
            </button>
            <button
              className="btn btn-success btn-sm"
              onClick={() => {
                setMastery(card.id, 'known');
                setFlipped(false);
                setIndex((i) => Math.min(i + 1, deck.length - 1));
              }}
            >
              ✓ I know this
            </button>
            <button
              className="btn btn-outline btn-sm"
              disabled={index >= deck.length - 1}
              onClick={() => {
                setIndex((i) => i + 1);
                setFlipped(false);
              }}
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// -------------------------------------------------------------------- games

function TapeVisual({ sixteenths }: { sixteenths: number }) {
  // Every 1/16" tick is drawn and countable: 1/2 longest, then 1/4, 1/8,
  // 1/16 shortest — same hierarchy as a real tape.
  const marks = Array.from({ length: 17 }, (_, i) => i);
  const labels: Record<number, string> = { 0: '0', 4: '1/4', 8: '1/2', 12: '3/4', 16: '1″' };
  return (
    <div className="bg-warning/20 border-warning/50 rounded-xl border p-4" aria-label={`Tape measure with mark at ${fractionLabel(sixteenths)} inch`}>
      <svg viewBox="0 0 340 92" className="w-full" role="img">
        <rect x="10" y="22" width="320" height="46" rx="4" fill="#f5c542" opacity="0.35" />
        {marks.map((i) => {
          const x = 10 + i * 20;
          const len = i % 8 === 0 ? 42 : i % 4 === 0 ? 34 : i % 2 === 0 ? 25 : 16;
          const active = i === sixteenths;
          return (
            <g key={i}>
              <line
                x1={x}
                y1={22}
                x2={x}
                y2={22 + len}
                stroke={active ? '#e11d48' : 'currentColor'}
                strokeWidth={active ? 5 : i % 4 === 0 ? 2.4 : 1.8}
              />
              {labels[i] && (
                <text x={x} y={86} fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">
                  {labels[i]}
                </text>
              )}
              {active && (
                <text x={x} y={15} fontSize="14" textAnchor="middle" fill="#e11d48">▼</text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Games() {
  const recordGameScore = useAppStore((s) => s.recordGameScore);
  const bests = useAppStore((s) => s.data.progress.gameBests);
  const [active, setActive] = useState<GameId | null>(null);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const recorded = useRef(false);

  const start = (id: GameId) => {
    const game = GAMES.find((g) => g.id === id)!;
    recorded.current = false;
    setActive(id);
    setQuestions(Array.from({ length: 10 }, () => game.generate()));
    setIndex(0);
    setChosen(null);
    setScore(0);
  };

  const finished = active !== null && index >= questions.length;
  useEffect(() => {
    if (finished && active && !recorded.current) {
      recorded.current = true;
      recordGameScore(active, score, questions.length);
    }
  }, [finished, active, score, questions.length, recordGameScore]);

  if (!active) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        {GAMES.map((g) => (
          <button
            key={g.id}
            className="card bg-base-200 hover:bg-base-300 text-left transition-colors"
            onClick={() => start(g.id)}
          >
            <div className="card-body p-5">
              <span className="text-3xl" aria-hidden>{g.icon}</span>
              <h3 className="card-title">{g.title}</h3>
              <p className="text-base-content/70 text-sm">{g.summary}</p>
              {bests[g.id] && (
                <span className="badge badge-outline badge-sm">
                  Best: {bests[g.id].score}/{bests[g.id].total}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    );
  }

  if (finished) {
    return (
      <section className="card bg-base-200">
        <div className="card-body items-center space-y-3 p-8 text-center">
          <p className="text-5xl" aria-hidden>{score >= 8 ? '🏆' : score >= 5 ? '⚡' : '🔧'}</p>
          <h2 className="text-2xl font-black">{score}/{questions.length}</h2>
          <p className="text-base-content/70">
            {score >= 8 ? 'Field-ready.' : score >= 5 ? 'Getting there — run it again.' : 'Practice makes permanent. One more round.'}
          </p>
          <div className="flex gap-2">
            <button className="btn btn-primary btn-sm" onClick={() => start(active)}>
              Play again
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => setActive(null)}>
              All games
            </button>
          </div>
        </div>
      </section>
    );
  }

  const q = questions[index];
  const revealed = chosen !== null;
  return (
    <section className="card bg-base-200">
      <div className="card-body space-y-4 p-5">
        <div className="flex items-center gap-2 text-sm">
          <span className="badge badge-primary">{index + 1} / {questions.length}</span>
          <span className="badge badge-outline">Score {score}</span>
          <button className="btn btn-ghost btn-xs ml-auto" onClick={() => setActive(null)}>
            Quit
          </button>
        </div>
        <h2 className="text-xl font-bold">{q.prompt}</h2>
        {q.visual?.kind === 'tape' && <TapeVisual sixteenths={q.visual.sixteenths} />}
        {q.visual?.kind === 'swatch' && (
          <div
            className="border-base-300 h-16 rounded-xl border"
            style={{ backgroundColor: q.visual.color }}
            aria-label="Wire color swatch"
          />
        )}
        <div className="grid gap-2 sm:grid-cols-2">
          {q.choices.map((choice, i) => (
            <button
              key={i}
              tabIndex={revealed ? -1 : 0}
              onClick={() => {
                if (revealed) return;
                setChosen(i);
                if (i === q.answerIndex) setScore((s) => s + 1);
              }}
              className={`btn h-auto justify-start whitespace-normal py-3 text-left ${
                revealed && i === q.answerIndex
                  ? 'choice-correct pointer-events-none ring-2 ring-success ring-offset-2 ring-offset-base-200'
                  : revealed && i === chosen
                    ? 'choice-wrong pointer-events-none ring-2 ring-error ring-offset-2 ring-offset-base-200'
                    : revealed
                      ? 'choice-other pointer-events-none'
                      : 'btn-outline'
              }`}
            >
              {choice}
              {revealed && i === q.answerIndex && <span className="ml-auto font-black">✓</span>}
              {revealed && i === chosen && i !== q.answerIndex && (
                <span className="ml-auto font-black">✗</span>
              )}
            </button>
          ))}
        </div>
        {revealed && (
          <div className="bg-base-100 space-y-2 rounded-xl p-4">
            <p>{q.explanation}</p>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setChosen(null);
                setIndex((i) => i + 1);
              }}
            >
              {index + 1 >= questions.length ? 'See score →' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- dashboard

function Dashboard() {
  const progress = useAppStore((s) => s.data.progress);
  const accuracy = topicAccuracy(progress.quizAttempts);
  const cards = useMemo(allFlashcards, []);
  const known = cards.filter((c) => progress.flashcardMastery[c.id] === 'known').length;
  const learning = cards.filter((c) => progress.flashcardMastery[c.id] === 'learning').length;
  const totalAnswered = progress.quizAttempts.reduce((a, t) => a + t.total, 0);
  const totalCorrect = progress.quizAttempts.reduce((a, t) => a + t.correct, 0);

  return (
    <div className="space-y-4">
      <div className="stats stats-vertical bg-base-200 sm:stats-horizontal w-full shadow">
        <div className="stat">
          <div className="stat-title">🔥 Current streak</div>
          <div className="stat-value">{displayStreak(progress.streak)} days</div>
          <div className="stat-desc">Longest: {progress.streak.longest} days</div>
        </div>
        <div className="stat">
          <div className="stat-title">❓ Questions answered</div>
          <div className="stat-value">{totalAnswered}</div>
          <div className="stat-desc">
            {totalAnswered
              ? `${Math.round((totalCorrect / totalAnswered) * 100)}% correct overall`
              : 'Take a drill to start'}
          </div>
        </div>
        <div className="stat">
          <div className="stat-title">🃏 Flashcards mastered</div>
          <div className="stat-value">{known}/{cards.length}</div>
          <div className="stat-desc">{learning} marked still learning</div>
        </div>
      </div>

      <section className="card bg-base-200">
        <div className="card-body space-y-3 p-5">
          <h2 className="card-title">Accuracy by topic</h2>
          {Object.keys(accuracy).length === 0 ? (
            <p className="text-base-content/70 text-sm">
              No quiz attempts yet — your per-topic strengths and weak spots will show up here.
            </p>
          ) : (
            QUIZ_TOPICS.filter((t) => accuracy[t.id]).map((t) => {
              const a = accuracy[t.id];
              return (
                <div key={t.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{t.icon} {t.label}</span>
                    <span className="text-base-content/60">
                      {a.correct}/{a.total} · {a.pct}%
                    </span>
                  </div>
                  <progress
                    className={`progress w-full ${a.pct >= 80 ? 'progress-success' : a.pct >= 60 ? 'progress-warning' : 'progress-error'}`}
                    value={a.pct}
                    max={100}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>

      <section className="card bg-base-200">
        <div className="card-body space-y-2 p-5">
          <h2 className="card-title">Recent attempts</h2>
          {progress.quizAttempts.length === 0 ? (
            <p className="text-base-content/70 text-sm">Nothing yet. The Daily Drill is a good first rep.</p>
          ) : (
            <ul className="divide-base-300 divide-y">
              {progress.quizAttempts.slice(0, 10).map((a, i) => (
                <li key={i} className="flex flex-wrap items-center gap-2 py-2 text-sm">
                  <span className="badge badge-outline capitalize">{a.mode}</span>
                  {a.topic && <span>{topicLabel(a.topic)}</span>}
                  <span className="font-semibold">
                    {a.correct}/{a.total}
                  </span>
                  <span className="text-base-content/50 ml-auto">
                    {new Date(a.at).toLocaleDateString()}{' '}
                    {new Date(a.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {progress.mockExams.length > 0 && (
            <>
              <h3 className="pt-2 font-bold">Mock exams</h3>
              <ul className="space-y-1 text-sm">
                {progress.mockExams.slice(0, 8).map((m) => (
                  <li key={m.at}>
                    {m.correct}/{m.total} · {m.pct}% · {m.passed ? 'Pass' : 'Below 70%'}
                  </li>
                ))}
              </ul>
            </>
          )}
          {Object.keys(progress.gameBests).length > 0 && (
            <>
              <h3 className="pt-2 font-bold">Game bests</h3>
              <div className="flex flex-wrap gap-2">
                {GAMES.filter((g) => progress.gameBests[g.id]).map((g) => (
                  <span key={g.id} className="badge badge-outline">
                    {g.icon} {g.title}: {progress.gameBests[g.id].score}/{progress.gameBests[g.id].total}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
