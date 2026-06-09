import { addDays, dayDiff, toKey } from "./date";

/**
 * Current "don't break the chain" streak: consecutive completed days ending
 * today. Today not being checked off yet doesn't break the streak — as long as
 * yesterday is done, the chain is still alive (you have until midnight). The
 * streak is 0 only once a full day has been missed.
 */
export function currentStreak(completions: string[]): number {
  if (completions.length === 0) return 0;
  const done = new Set(completions);

  let cursor = new Date();
  if (!done.has(toKey(cursor))) {
    // today not done yet — fall back to yesterday as the chain's tail
    cursor = addDays(cursor, -1);
    if (!done.has(toKey(cursor))) return 0;
  }

  let streak = 0;
  while (done.has(toKey(cursor))) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** Longest run of consecutive completed days ever recorded. */
export function bestStreak(completions: string[]): number {
  if (completions.length === 0) return 0;
  const keys = [...new Set(completions)].sort();

  let best = 1;
  let run = 1;
  for (let i = 1; i < keys.length; i++) {
    run = dayDiff(keys[i - 1], keys[i]) === 1 ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
}
