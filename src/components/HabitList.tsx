"use client";

import type { Habit } from "@/hooks/useHabits";
import { HabitCard } from "./HabitCard";

type Props = {
  habits: Habit[];
  onToggleToday: (id: string) => void;
  onToggleDate: (id: string, key: string) => void;
  onEdit: (id: string, updates: { name?: string }) => void;
  onDelete: (id: string) => void;
};

export function HabitList({
  habits,
  onToggleToday,
  onToggleDate,
  onEdit,
  onDelete,
}: Props) {
  if (habits.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/50 p-10 text-center dark:border-slate-700 dark:bg-slate-800/30">
        <p className="text-lg font-medium">No habits yet</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Add your first habit above and start building your streak. 🔥
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onToggleToday={onToggleToday}
          onToggleDate={onToggleDate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
