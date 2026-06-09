"use client";

import { useMemo } from "react";
import type { Habit } from "@/hooks/useHabits";
import { todayKey } from "@/lib/date";
import { bestStreak } from "@/lib/streaks";

type Props = {
  habits: Habit[];
};

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="text-2xl font-bold tabular-nums">{value}</div>
      <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </div>
    </div>
  );
}

/** Overview cards: totals, today's progress, and longest streak across habits. */
export function StatsBar({ habits }: Props) {
  const stats = useMemo(() => {
    const today = todayKey();
    const total = habits.length;
    const completedToday = habits.filter((h) =>
      h.completions.includes(today),
    ).length;
    const percent = total === 0 ? 0 : Math.round((completedToday / total) * 100);
    const longest = habits.reduce(
      (max, h) => Math.max(max, bestStreak(h.completions)),
      0,
    );
    return { total, completedToday, percent, longest };
  }, [habits]);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Stat label="Habits" value={stats.total} />
      <Stat
        label="Done today"
        value={`${stats.completedToday}/${stats.total}`}
      />
      <Stat label="Today" value={`${stats.percent}%`} />
      <Stat label="Best streak" value={stats.longest} />
    </div>
  );
}
