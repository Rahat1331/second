"use client";

import { AddHabitForm } from "@/components/AddHabitForm";
import { HabitList } from "@/components/HabitList";
import { StatsBar } from "@/components/StatsBar";
import { useHabits } from "@/hooks/useHabits";

export default function Home() {
  const {
    habits,
    mounted,
    addHabit,
    editHabit,
    deleteHabit,
    toggleToday,
    toggleDate,
  } = useHabits();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Habit Tracker
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Build streaks, don&apos;t break the chain. Everything is saved in your
          browser — no account needed.
        </p>
      </header>

      {/* Render a stable skeleton until localStorage has been read, to avoid
          hydration mismatches (stored data is client-only). */}
      {!mounted ? (
        <div
          className="h-40 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"
          aria-hidden
        />
      ) : (
        <div className="flex flex-col gap-6">
          <StatsBar habits={habits} />
          <AddHabitForm onAdd={addHabit} />
          <HabitList
            habits={habits}
            onToggleToday={toggleToday}
            onToggleDate={toggleDate}
            onEdit={editHabit}
            onDelete={deleteHabit}
          />
        </div>
      )}
    </main>
  );
}
