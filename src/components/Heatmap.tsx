"use client";

import { useMemo } from "react";
import { addDays, formatDisplay, toKey, todayKey } from "@/lib/date";

const WEEKS = 13; // ~3 months, GitHub-contribution style

type Props = {
  /** Completed date keys for a single habit. */
  completions: string[];
  /** Accent color used for completed cells. */
  color: string;
  /** Toggle a specific day on/off. */
  onToggle: (key: string) => void;
};

/**
 * A GitHub-style heatmap of the last ~13 weeks. Columns are weeks (Sun–Sat),
 * rows are weekdays. Future days are blanked out; past/today cells are clickable
 * to toggle that day's completion.
 */
export function Heatmap({ completions, color, onToggle }: Props) {
  const today = todayKey();
  const done = useMemo(() => new Set(completions), [completions]);

  const weeks = useMemo(() => {
    const now = new Date();
    // Align the grid so the last column ends on this week's Saturday.
    const lastSaturday = addDays(now, 6 - now.getDay());
    const start = addDays(lastSaturday, -(WEEKS * 7 - 1)); // a Sunday

    const cols: (string | null)[][] = [];
    for (let w = 0; w < WEEKS; w++) {
      const col: (string | null)[] = [];
      for (let d = 0; d < 7; d++) {
        const key = toKey(addDays(start, w * 7 + d));
        col.push(key > today ? null : key); // null = future placeholder
      }
      cols.push(col);
    }
    return cols;
  }, [today]);

  return (
    <div className="flex gap-1 overflow-x-auto pb-1" aria-label="Completion heatmap">
      {weeks.map((col, w) => (
        <div key={w} className="flex flex-col gap-1">
          {col.map((key, d) => {
            if (key === null) {
              return <div key={d} className="h-3.5 w-3.5" aria-hidden />;
            }
            const isDone = done.has(key);
            const isToday = key === today;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onToggle(key)}
                title={`${formatDisplay(key)}${isDone ? " — done" : ""}`}
                aria-label={`${formatDisplay(key)}${isDone ? ", completed" : ", not completed"}`}
                aria-pressed={isDone}
                className={`h-3.5 w-3.5 rounded-[3px] transition hover:ring-2 hover:ring-offset-1 hover:ring-slate-400 dark:hover:ring-offset-slate-900 ${
                  isToday ? "ring-1 ring-slate-400 dark:ring-slate-500" : ""
                } ${isDone ? "" : "bg-slate-200 dark:bg-slate-700"}`}
                style={isDone ? { backgroundColor: color } : undefined}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
