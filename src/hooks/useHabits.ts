"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { todayKey } from "@/lib/date";

export type Habit = {
  id: string;
  name: string;
  color: string;
  createdAt: string; // ISO timestamp
  completions: string[]; // 'YYYY-MM-DD' keys that are checked off
};

const STORAGE_KEY = "habit-tracker:habits";

/** All habit state plus CRUD + check-in actions, persisted to localStorage. */
export function useHabits() {
  const {
    value: habits,
    setValue: setHabits,
    mounted,
  } = useLocalStorage<Habit[]>(STORAGE_KEY, []);

  const addHabit = useCallback(
    (name: string, color: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      const habit: Habit = {
        id: crypto.randomUUID(),
        name: trimmed,
        color,
        createdAt: new Date().toISOString(),
        completions: [],
      };
      setHabits((prev) => [...prev, habit]);
    },
    [setHabits],
  );

  const editHabit = useCallback(
    (id: string, updates: Partial<Pick<Habit, "name" | "color">>) => {
      setHabits((prev) =>
        prev.map((h) =>
          h.id === id
            ? { ...h, ...updates, name: updates.name?.trim() || h.name }
            : h,
        ),
      );
    },
    [setHabits],
  );

  const deleteHabit = useCallback(
    (id: string) => {
      setHabits((prev) => prev.filter((h) => h.id !== id));
    },
    [setHabits],
  );

  const toggleDate = useCallback(
    (id: string, key: string) => {
      setHabits((prev) =>
        prev.map((h) => {
          if (h.id !== id) return h;
          const has = h.completions.includes(key);
          return {
            ...h,
            completions: has
              ? h.completions.filter((k) => k !== key)
              : [...h.completions, key],
          };
        }),
      );
    },
    [setHabits],
  );

  const toggleToday = useCallback(
    (id: string) => toggleDate(id, todayKey()),
    [toggleDate],
  );

  return {
    habits,
    mounted,
    addHabit,
    editHabit,
    deleteHabit,
    toggleDate,
    toggleToday,
  };
}
