"use client";

import { useState } from "react";
import type { Habit } from "@/hooks/useHabits";
import { todayKey } from "@/lib/date";
import { bestStreak, currentStreak } from "@/lib/streaks";
import { Heatmap } from "./Heatmap";

type Props = {
  habit: Habit;
  onToggleToday: (id: string) => void;
  onToggleDate: (id: string, key: string) => void;
  onEdit: (id: string, updates: { name?: string }) => void;
  onDelete: (id: string) => void;
};

export function HabitCard({
  habit,
  onToggleToday,
  onToggleDate,
  onEdit,
  onDelete,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(habit.name);

  const doneToday = habit.completions.includes(todayKey());
  const current = currentStreak(habit.completions);
  const best = bestStreak(habit.completions);

  function saveEdit() {
    onEdit(habit.id, { name: draftName });
    setEditing(false);
  }

  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: habit.color }}
            aria-hidden
          />
          {editing ? (
            <input
              autoFocus
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit();
                if (e.key === "Escape") {
                  setDraftName(habit.name);
                  setEditing(false);
                }
              }}
              onBlur={saveEdit}
              maxLength={60}
              aria-label="Edit habit name"
              className="min-w-0 rounded-md border border-slate-300 bg-transparent px-2 py-0.5 text-base font-semibold outline-none focus:border-slate-500 dark:border-slate-600"
            />
          ) : (
            <h3 className="truncate text-base font-semibold">{habit.name}</h3>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setDraftName(habit.name);
              setEditing(true);
            }}
            aria-label={`Rename ${habit.name}`}
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            ✏️
          </button>
          <button
            type="button"
            onClick={() => onDelete(habit.id)}
            aria-label={`Delete ${habit.name}`}
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onToggleToday(habit.id)}
          aria-pressed={doneToday}
          className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
            doneToday
              ? "border-transparent text-white"
              : "border-slate-300 text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:text-slate-200"
          }`}
          style={doneToday ? { backgroundColor: habit.color } : undefined}
        >
          <span aria-hidden>{doneToday ? "✓" : "○"}</span>
          {doneToday ? "Done today" : "Mark today"}
        </button>

        <span className="text-sm text-slate-600 dark:text-slate-300">
          🔥 <strong>{current}</strong> day{current === 1 ? "" : "s"} streak
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          Best: <strong>{best}</strong>
        </span>
      </div>

      <div className="mt-4">
        <Heatmap
          completions={habit.completions}
          color={habit.color}
          onToggle={(key) => onToggleDate(habit.id, key)}
        />
      </div>
    </li>
  );
}
