import { describe, expect, it } from 'vitest';
import {
  allFlashcards,
  dailyDrillQuestions,
  dateKey,
  displayStreak,
  fractionLabel,
  gaugeBreakerQuestion,
  scoreAttempt,
  seededRng,
  selectQuestions,
  shuffle,
  tapeMeasureQuestion,
  topicAccuracy,
  touchStreak,
  wireColorQuestion,
} from './academy';
import { QUESTIONS } from '../content/questions';
import { DEFAULT_PROGRESS } from './storage';

describe('quiz selection & scoring', () => {
  it('filters by topic and difficulty, respects count', () => {
    const picked = selectQuestions(
      { topic: 'safety-loto', difficulty: 'all', count: 5 },
      seededRng(42),
    );
    expect(picked).toHaveLength(5);
    expect(picked.every((q) => q.topic === 'safety-loto')).toBe(true);
  });

  it('never returns more than the pool', () => {
    const picked = selectQuestions({ topic: 'all', count: 10000 }, seededRng(1));
    expect(picked).toHaveLength(QUESTIONS.length);
  });

  it('scores attempts with per-topic breakdown; timeout counts wrong', () => {
    const [a, b] = QUESTIONS;
    const attempt = scoreAttempt('mixed', [
      { question: a, chosenIndex: a.answerIndex },
      { question: b, chosenIndex: -1 },
    ]);
    expect(attempt.correct).toBe(1);
    expect(attempt.total).toBe(2);
    const totals = Object.values(attempt.byTopic).reduce((s, t) => s + t.total, 0);
    expect(totals).toBe(2);
  });

  it('daily drill is deterministic per date and has 5 questions', () => {
    const one = dailyDrillQuestions('2026-12-23').map((q) => q.id);
    const two = dailyDrillQuestions('2026-12-23').map((q) => q.id);
    const other = dailyDrillQuestions('2026-12-24').map((q) => q.id);
    expect(one).toHaveLength(5);
    expect(one).toEqual(two);
    expect(one).not.toEqual(other);
  });

  it('aggregates topic accuracy across attempts', () => {
    const acc = topicAccuracy([
      {
        at: 1, mode: 'topic', correct: 3, total: 4,
        byTopic: { motors: { correct: 3, total: 4 } },
      },
      {
        at: 2, mode: 'mixed', correct: 1, total: 2,
        byTopic: { motors: { correct: 1, total: 2 }, 'color-codes': { correct: 0, total: 0 } },
      },
    ]);
    expect(acc.motors).toEqual({ correct: 4, total: 6, pct: 67 });
  });
});

describe('streaks', () => {
  const base = { ...DEFAULT_PROGRESS.streak };
  it('starts at 1, increments on consecutive days, same day is a no-op', () => {
    let s = touchStreak(base, '2026-12-20');
    expect(s).toEqual({ current: 1, longest: 1, lastActiveDate: '2026-12-20' });
    s = touchStreak(s, '2026-12-20');
    expect(s.current).toBe(1);
    s = touchStreak(s, '2026-12-21');
    expect(s.current).toBe(2);
    expect(s.longest).toBe(2);
  });

  it('resets after a gap but keeps longest; month boundary works', () => {
    let s = touchStreak({ current: 5, longest: 9, lastActiveDate: '2026-12-31' }, '2027-01-01');
    expect(s.current).toBe(6);
    s = touchStreak(s, '2027-01-05');
    expect(s.current).toBe(1);
    expect(s.longest).toBe(9);
  });

  it('display streak expires after a missed day', () => {
    const s = { current: 4, longest: 4, lastActiveDate: '2026-12-20' };
    expect(displayStreak(s, '2026-12-20')).toBe(4);
    expect(displayStreak(s, '2026-12-21')).toBe(4);
    expect(displayStreak(s, '2026-12-22')).toBe(0);
    expect(displayStreak(base, '2026-12-22')).toBe(0);
  });

  it('dateKey formats local dates', () => {
    expect(dateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('flashcards', () => {
  it('combines dedicated cards with glossary cards, unique ids', () => {
    const cards = allFlashcards();
    expect(cards.length).toBeGreaterThan(150);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
    expect(cards.every((c) => c.front && c.back && c.category)).toBe(true);
  });
});

describe('games', () => {
  it('fraction labels reduce correctly', () => {
    expect(fractionLabel(8)).toBe('1/2');
    expect(fractionLabel(4)).toBe('1/4');
    expect(fractionLabel(6)).toBe('3/8');
    expect(fractionLabel(1)).toBe('1/16');
    expect(fractionLabel(16)).toBe('1');
  });

  it('tape questions: answer matches the mark, 4 distinct choices', () => {
    for (let seed = 0; seed < 50; seed++) {
      const q = tapeMeasureQuestion(seededRng(seed));
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      const mark = q.visual?.kind === 'tape' ? q.visual.sixteenths : -1;
      expect(q.choices[q.answerIndex]).toBe(`${fractionLabel(mark)}"`);
    }
  });

  it('wire color + gauge questions are well-formed', () => {
    for (let seed = 0; seed < 50; seed++) {
      for (const q of [wireColorQuestion(seededRng(seed)), gaugeBreakerQuestion(seededRng(seed))]) {
        expect(q.choices).toHaveLength(4);
        expect(new Set(q.choices).size).toBe(4);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(20);
      }
    }
  });

  it('shuffle is a permutation and seedable', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8];
    const a = shuffle(input, seededRng(7));
    const b = shuffle(input, seededRng(7));
    expect(a).toEqual(b);
    expect([...a].sort()).toEqual(input);
  });
});
