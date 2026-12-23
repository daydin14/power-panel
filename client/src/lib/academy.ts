/**
 * Circuit Academy pure logic: quiz selection/scoring, streaks, daily
 * drill seeding, flashcard deck building, and the three games' question
 * generators. All functions take an injectable RNG so tests are exact.
 */
import { GLOSSARY } from '../content/glossary';
import { DEDICATED_FLASHCARDS, type Flashcard } from '../content/flashcards';
import { QUESTIONS, type QuizQuestion, type QuizTopic } from '../content/questions';
import type { Difficulty } from './types';
import type { QuizAttempt } from './storage';
import { dateKey } from './dates';

export { dateKey, displayStreak, touchStreak } from './dates';

export type Rng = () => number;

/** Deterministic RNG (mulberry32) for the daily drill + tests. */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export interface QuizConfig {
  topic?: QuizTopic | 'all';
  difficulty?: Difficulty | 'all';
  count: number;
}

export function selectQuestions(
  config: QuizConfig,
  rng: Rng = Math.random,
  bank: QuizQuestion[] = QUESTIONS,
): QuizQuestion[] {
  const pool = bank.filter(
    (q) =>
      (!config.topic || config.topic === 'all' || q.topic === config.topic) &&
      (!config.difficulty ||
        config.difficulty === 'all' ||
        q.difficulty === config.difficulty),
  );
  return shuffle(pool, rng).slice(0, Math.min(config.count, pool.length));
}

/** Same 5 questions for everyone on a given date (seeded by date key). */
export function dailyDrillQuestions(
  today: string = dateKey(),
  bank: QuizQuestion[] = QUESTIONS,
): QuizQuestion[] {
  const seed = [...today].reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
  return shuffle(bank, seededRng(seed)).slice(0, 5);
}

export interface AnsweredQuestion {
  question: QuizQuestion;
  chosenIndex: number; // -1 = timed out / skipped
}

export function scoreAttempt(
  mode: QuizAttempt['mode'],
  answers: AnsweredQuestion[],
  topic?: string,
  at: number = Date.now(),
): QuizAttempt {
  const byTopic: QuizAttempt['byTopic'] = {};
  let correct = 0;
  for (const a of answers) {
    const ok = a.chosenIndex === a.question.answerIndex;
    if (ok) correct++;
    const bucket = (byTopic[a.question.topic] ??= { correct: 0, total: 0 });
    bucket.total++;
    if (ok) bucket.correct++;
  }
  return { at, mode, topic, correct, total: answers.length, byTopic };
}

/** Lifetime accuracy per topic across all stored attempts. */
export function topicAccuracy(
  attempts: QuizAttempt[],
): Record<string, { correct: number; total: number; pct: number }> {
  const out: Record<string, { correct: number; total: number; pct: number }> = {};
  for (const attempt of attempts) {
    for (const [topic, s] of Object.entries(attempt.byTopic)) {
      const bucket = (out[topic] ??= { correct: 0, total: 0, pct: 0 });
      bucket.correct += s.correct;
      bucket.total += s.total;
    }
  }
  for (const bucket of Object.values(out)) {
    bucket.pct = bucket.total ? Math.round((bucket.correct / bucket.total) * 100) : 0;
  }
  return out;
}

// ---------------------------------------------------------------- flashcards

/** Glossary terms become cards (term → definition) + dedicated cards. */
export function allFlashcards(): Flashcard[] {
  const fromGlossary: Flashcard[] = GLOSSARY.map((t) => ({
    id: `gloss-${t.id}`,
    front: t.term,
    back: t.definition,
    category: t.category,
    necRef: t.necRef,
  }));
  return [...DEDICATED_FLASHCARDS, ...fromGlossary];
}

export function flashcardCategories(cards: Flashcard[] = allFlashcards()): string[] {
  return [...new Set(cards.map((c) => c.category))].sort();
}

// ------------------------------------------------------------------- games

export interface GameQuestion {
  prompt: string;
  /** Optional visual payload the page renders (tape marks, color swatch). */
  visual?: { kind: 'tape'; sixteenths: number } | { kind: 'swatch'; color: string };
  choices: string[];
  answerIndex: number;
  explanation: string;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function fractionLabel(sixteenths: number): string {
  if (sixteenths === 0) return '0';
  if (sixteenths === 16) return '1';
  const g = gcd(sixteenths, 16);
  return `${sixteenths / g}/${16 / g}`;
}

/** Tape-measure drill: a mark at N/16 past the inch → pick the fraction. */
export function tapeMeasureQuestion(rng: Rng = Math.random): GameQuestion {
  const mark = 1 + Math.floor(rng() * 15); // 1..15 sixteenths
  const distractors = new Set<number>();
  while (distractors.size < 3) {
    const d = 1 + Math.floor(rng() * 15);
    if (d !== mark) distractors.add(d);
  }
  const options = shuffle([mark, ...distractors], rng);
  return {
    prompt: 'The highlighted mark is how far past the inch line?',
    visual: { kind: 'tape', sixteenths: mark },
    choices: options.map((n) => `${fractionLabel(n)}"`),
    answerIndex: options.indexOf(mark),
    explanation: `Count the small marks: ${mark} sixteenths = ${fractionLabel(mark)} of an inch. Longer marks are the bigger fractions — the half-inch mark is longest, then quarters, eighths, sixteenths.`,
  };
}

const WIRE_COLORS: { color: string; name: string; role: string; system: string }[] = [
  { color: '#111111', name: 'Black', role: 'Hot — L1 in 120/240 V and 208Y/120 V', system: '120/240 + 208Y/120' },
  { color: '#cc2222', name: 'Red', role: 'Hot — L2 in 120/240 V and 208Y/120 V', system: '120/240 + 208Y/120' },
  { color: '#2255cc', name: 'Blue', role: 'Hot — L3 in 208Y/120 V three-phase', system: '208Y/120' },
  { color: '#7a4a21', name: 'Brown', role: 'Hot — L1 in 480Y/277 V', system: '480Y/277' },
  { color: '#e07b1f', name: 'Orange', role: 'Hot — L2 in 480Y/277 V (also the required high-leg marking on 4-wire delta)', system: '480Y/277' },
  { color: '#e8c832', name: 'Yellow', role: 'Hot — L3 in 480Y/277 V', system: '480Y/277' },
  { color: '#f2f2f2', name: 'White', role: 'Neutral (grounded conductor) — identified white or gray', system: 'all' },
  { color: '#9a9a9a', name: 'Gray', role: 'Neutral — common on 480Y/277 V so it is not confused with 120 V neutrals', system: '480Y/277' },
  { color: '#2e9e4f', name: 'Green', role: 'Equipment grounding conductor — never a current-carrying neutral', system: 'all' },
];

export function wireColorQuestion(rng: Rng = Math.random): GameQuestion {
  const target = WIRE_COLORS[Math.floor(rng() * WIRE_COLORS.length)];
  const others = shuffle(
    WIRE_COLORS.filter((c) => c.name !== target.name),
    rng,
  ).slice(0, 3);
  const options = shuffle([target, ...others], rng);
  return {
    prompt: `A ${target.name.toLowerCase()} conductor in a ${target.system === 'all' ? 'typical' : target.system} system is usually…`,
    visual: { kind: 'swatch', color: target.color },
    choices: options.map((c) => c.role),
    answerIndex: options.indexOf(target),
    explanation: `${target.name} = ${target.role}. Colors are convention for hots — always test before you touch. Neutral (white/gray) and ground (green/bare) identification is code-required.`,
  };
}

const GAUGE_BREAKER: { gauge: string; breaker: number; note: string }[] = [
  { gauge: '14 AWG copper', breaker: 15, note: 'Lighting and general receptacle circuits.' },
  { gauge: '12 AWG copper', breaker: 20, note: 'Kitchen/bath/laundry receptacle circuits.' },
  { gauge: '10 AWG copper', breaker: 30, note: 'Electric dryer, larger AC units.' },
  { gauge: '8 AWG copper', breaker: 50, note: '75 °C ampacity is 50 A — ranges and small subpanels.' },
  { gauge: '6 AWG copper', breaker: 60, note: '75 °C ampacity is 65 A, so 60 A is the largest standard breaker at or under it — range/EV territory.' },
  { gauge: '12 AWG aluminum', breaker: 15, note: 'Aluminum needs a bigger size for the same job — 240.4(D) caps it at 15 A.' },
  { gauge: '10 AWG aluminum', breaker: 25, note: '240.4(D) caps 10 AWG aluminum at 25 A.' },
];

export function gaugeBreakerQuestion(rng: Rng = Math.random): GameQuestion {
  const target = GAUGE_BREAKER[Math.floor(rng() * GAUGE_BREAKER.length)];
  const sizes = [15, 20, 25, 30, 40, 50, 60, 70];
  const distractors = shuffle(
    sizes.filter((s) => s !== target.breaker),
    rng,
  ).slice(0, 3);
  const options = shuffle([target.breaker, ...distractors], rng);
  return {
    prompt: `What is the largest standard breaker that protects ${target.gauge} (75 °C terminations, before any derating)?`,
    choices: options.map((n) => `${n} A`),
    answerIndex: options.indexOf(target.breaker),
    explanation: `${target.gauge} → ${target.breaker} A. ${target.note} Small conductors are capped by NEC 240.4(D) even when the ampacity table shows more.`,
  };
}

export const GAMES = [
  {
    id: 'tape-measure',
    title: 'Tape Measure Drill',
    icon: '📏',
    summary: 'Read the mark, pick the fraction. 10 rounds.',
    generate: tapeMeasureQuestion,
  },
  {
    id: 'wire-colors',
    title: 'Wire Color ID',
    icon: '🎨',
    summary: 'What does this conductor color mean? 10 rounds.',
    generate: wireColorQuestion,
  },
  {
    id: 'gauge-breaker',
    title: 'Gauge ↔ Breaker Match',
    icon: '🔌',
    summary: 'Match the wire size to its breaker. 10 rounds.',
    generate: gaugeBreakerQuestion,
  },
] as const;

export type GameId = (typeof GAMES)[number]['id'];
