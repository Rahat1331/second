// Pure date helpers. All keys are local-time 'YYYY-MM-DD' strings so that a
// "day" matches what the user sees on their own calendar (not UTC).

/** Convert a Date to a local 'YYYY-MM-DD' key. */
export function toKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Today's date key in local time. */
export function todayKey(): string {
  return toKey(new Date());
}

/** Parse a 'YYYY-MM-DD' key back into a local Date (midnight). */
export function fromKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Return a new Date offset by `days` (can be negative). */
export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/** Whole-day difference between two keys (b - a). */
export function dayDiff(a: string, b: string): number {
  return Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86_400_000);
}

/** Array of date keys for the last `n` days, oldest first, ending today. */
export function lastNDays(n: number): string[] {
  const today = new Date();
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    out.push(toKey(addDays(today, -i)));
  }
  return out;
}

/** Human-friendly label for a date key, e.g. "Jun 9, 2026". */
export function formatDisplay(key: string): string {
  return fromKey(key).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
