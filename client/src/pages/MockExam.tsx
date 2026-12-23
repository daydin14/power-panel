import { useEffect, useMemo, useRef, useState } from 'react';
import { QUESTIONS, QUIZ_TOPICS, type QuizQuestion } from '../content/questions';
import { scoreAttempt, shuffle } from '../lib/academy';
import { useAppStore } from '../stores/appStore';

const PASS_PCT = 70;

function topicLabel(id: string) {
  return QUIZ_TOPICS.find((t) => t.id === id)?.label ?? id;
}

export function MockExam() {
  const recordMockExam = useAppStore((s) => s.recordMockExam);
  const history = useAppStore((s) => s.data.progress.mockExams);
  const [count, setCount] = useState<25 | 50>(25);
  const [minutes, setMinutes] = useState(30);
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [done, setDone] = useState(false);
  const startedAt = useRef(0);
  const recorded = useRef(false);

  const start = () => {
    const picked = shuffle(QUESTIONS).slice(0, count);
    setQuestions(picked);
    setIndex(0);
    setAnswers(Array.from({ length: picked.length }, () => null));
    setFlags({});
    setSecondsLeft(minutes * 60);
    setDone(false);
    recorded.current = false;
    startedAt.current = Date.now();
  };

  useEffect(() => {
    if (!questions || done) return;
    if (secondsLeft <= 0) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [questions, done, secondsLeft]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!questions || done) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) {
        setAnswers((prev) => prev.map((a, i) => (i === index ? n - 1 : a)));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [questions, done, index]);

  const scored = useMemo(() => {
    if (!questions || !done) return null;
    const answered = questions.map((q, i) => ({
      question: q,
      chosenIndex: answers[i] ?? -1,
    }));
    return scoreAttempt('mock', answered);
  }, [questions, done, answers]);

  useEffect(() => {
    if (!scored || recorded.current) return;
    recorded.current = true;
    const pct = scored.total ? Math.round((scored.correct / scored.total) * 100) : 0;
    recordMockExam({
      at: Date.now(),
      correct: scored.correct,
      total: scored.total,
      pct,
      passed: pct >= PASS_PCT,
      durationSec: Math.round((Date.now() - startedAt.current) / 1000),
      byTopic: scored.byTopic,
    });
  }, [scored, recordMockExam]);

  if (!questions) {
    return (
      <section className="card bg-base-200">
        <div className="card-body space-y-4 p-5">
          <h2 className="card-title">Mock exam</h2>
          <p className="text-base-content/70 text-sm">
            Timed practice from the full question bank. Pass mark is {PASS_PCT}%.
            Keys 1–4 pick an answer.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="form-control">
              <span className="label-text mb-1 font-semibold">Questions</span>
              <select
                className="select select-bordered"
                value={count}
                onChange={(e) => setCount(Number(e.target.value) as 25 | 50)}
              >
                <option value={25}>25 questions</option>
                <option value={50}>50 questions</option>
              </select>
            </label>
            <label className="form-control">
              <span className="label-text mb-1 font-semibold">Time limit</span>
              <select
                className="select select-bordered"
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
              >
                {[20, 30, 45, 60].map((m) => (
                  <option key={m} value={m}>{m} minutes</option>
                ))}
              </select>
            </label>
          </div>
          <button className="btn btn-primary w-fit" onClick={start}>
            Start mock exam →
          </button>
          {history.length > 0 && (
            <div>
              <h3 className="mb-2 font-bold">Recent mock exams</h3>
              <ul className="space-y-1 text-sm">
                {history.slice(0, 5).map((h) => (
                  <li key={h.at}>
                    {h.correct}/{h.total} · {h.pct}% · {h.passed ? 'Pass' : 'Needs work'}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (done && scored) {
    const pct = scored.total ? Math.round((scored.correct / scored.total) * 100) : 0;
    const passed = pct >= PASS_PCT;
    return (
      <section className="card bg-base-200">
        <div className="card-body space-y-4 p-5">
          <h2 className="card-title text-2xl">
            {passed ? '✓ Pass' : '✗ Below 70%'} — {scored.correct}/{scored.total} ({pct}%)
          </h2>
          <div className="space-y-2">
            {QUIZ_TOPICS.filter((t) => scored.byTopic[t.id]).map((t) => {
              const b = scored.byTopic[t.id];
              return (
                <div key={t.id} className="flex justify-between text-sm">
                  <span>{t.icon} {t.label}</span>
                  <span>{b.correct}/{b.total}</span>
                </div>
              );
            })}
          </div>
          <div className="space-y-3">
            {questions.map((q, i) => {
              const chosen = answers[i];
              const ok = chosen === q.answerIndex;
              return (
                <div key={q.id} className={`rounded-xl border p-3 ${ok ? 'border-success/50' : 'border-error/50'}`}>
                  <p className="font-semibold">{ok ? '✓' : '✗'} {q.question}</p>
                  <p className="text-sm">
                    Your answer: {chosen === null ? 'blank' : q.choices[chosen]} · Correct: {q.choices[q.answerIndex]}
                  </p>
                  <p className="text-base-content/70 mt-1 text-sm">{q.explanation}</p>
                </div>
              );
            })}
          </div>
          <button className="btn btn-primary btn-sm w-fit" onClick={() => setQuestions(null)}>
            New mock exam
          </button>
        </div>
      </section>
    );
  }

  const current = questions[index];
  const mm = Math.floor(secondsLeft / 60);
  const ss = String(secondsLeft % 60).padStart(2, '0');
  return (
    <section className="card bg-base-200">
      <div className="card-body space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="badge badge-primary">{index + 1} / {questions.length}</span>
          <span className="badge badge-outline">{topicLabel(current.topic)}</span>
          <span className={`badge ml-auto ${secondsLeft <= 60 ? 'badge-error' : 'badge-warning'}`}>
            ⏱ {mm}:{ss}
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {questions.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`btn btn-xs ${i === index ? 'btn-primary' : answers[i] !== null ? 'btn-outline' : 'btn-ghost'} ${flags[i] ? 'ring-warning ring-2' : ''}`}
              onClick={() => setIndex(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <h2 className="text-xl font-bold">{current.question}</h2>
        <div className="grid gap-2">
          {current.choices.map((choice, i) => (
            <button
              key={i}
              type="button"
              className={`btn h-auto justify-start whitespace-normal py-3 text-left ${answers[index] === i ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setAnswers((prev) => prev.map((a, qi) => (qi === index ? i : a)))}
            >
              <span className="font-black">{i + 1}.</span> {choice}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-outline btn-sm" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
            ← Prev
          </button>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => setFlags((f) => ({ ...f, [index]: !f[index] }))}
          >
            {flags[index] ? 'Unflag' : 'Flag'}
          </button>
          <button
            className="btn btn-outline btn-sm"
            disabled={index >= questions.length - 1}
            onClick={() => setIndex((i) => i + 1)}
          >
            Next →
          </button>
          <button className="btn btn-primary btn-sm ml-auto" onClick={() => setDone(true)}>
            Submit exam
          </button>
        </div>
        <p className="text-base-content/60 text-xs">Keyboard: 1–4 select an answer.</p>
      </div>
    </section>
  );
}
