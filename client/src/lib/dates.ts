/** Date + streak helpers with no content imports (keeps main bundle light). */
import type { ProgressData } from './storage';

/** Local date key YYYY-MM-DD (streaks follow the user's calendar day). */
export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shiftDateKey(key: string, days: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return dateKey(new Date(y, m - 1, d + days));
}

/**
 * Record study activity for `today`. Same day = no change; yesterday =
 * streak + 1; older/never = restart at 1. Longest is preserved.
 */
export function touchStreak(
  streak: ProgressData['streak'],
  today: string = dateKey(),
): ProgressData['streak'] {
  if (streak.lastActiveDate === today) return streak;
  const current =
    streak.lastActiveDate === shiftDateKey(today, -1) ? streak.current + 1 : 1;
  return {
    current,
    longest: Math.max(streak.longest, current),
    lastActiveDate: today,
  };
}

/** Effective streak for display: a streak not fed yesterday/today is 0. */
export function displayStreak(
  streak: ProgressData['streak'],
  today: string = dateKey(),
): number {
  if (!streak.lastActiveDate) return 0;
  if (streak.lastActiveDate === today) return streak.current;
  if (streak.lastActiveDate === shiftDateKey(today, -1)) return streak.current;
  return 0;
}
