// Habit accent colors. Used for swatches and as the "completed" cell color in
// the heatmap. Hex values so they can be applied via inline style regardless of
// Tailwind's purge behavior.
export const HABIT_COLORS = [
  "#ef4444", // red
  "#f97316", // orange
  "#eab308", // yellow
  "#22c55e", // green
  "#06b6d4", // cyan
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#ec4899", // pink
] as const;

export const DEFAULT_COLOR = HABIT_COLORS[3];
