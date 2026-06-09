"use client";

import { useState } from "react";
import { DEFAULT_COLOR, HABIT_COLORS } from "@/lib/colors";

type Props = {
  onAdd: (name: string, color: string) => void;
};

/** Inline form to create a new habit with a name and an accent color. */
export function AddHabitForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [color, setColor] = useState<string>(DEFAULT_COLOR);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name, color);
    setName("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800"
    >
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New habit (e.g. Drink water, Read 20 min)"
        aria-label="Habit name"
        maxLength={60}
        className="flex-1 rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 dark:border-slate-600 dark:focus:ring-slate-700"
      />

      <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Habit color">
        {HABIT_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={color === c}
            aria-label={`Color ${c}`}
            onClick={() => setColor(c)}
            className={`h-6 w-6 rounded-full transition hover:scale-110 ${
              color === c ? "ring-2 ring-slate-500 ring-offset-2 dark:ring-offset-slate-800" : ""
            }`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>

      <button
        type="submit"
        disabled={!name.trim()}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
      >
        Add habit
      </button>
    </form>
  );
}
