// src/features/entries/lib/getEntryStatus.ts

import type { DailyEntry, EntryStatus } from "../types";

type GetEntryStatusParams = {
  entry?: Partial<DailyEntry> | null;
  today: string; // format: YYYY-MM-DD
};

const isSameDate = (a: string, b: string) => a === b;
const isFutureDate = (date: string, today: string) => date > today;
const isPastDate = (date: string, today: string) => date < today;

export function getEntryStatus({
  entry,
  today,
}: GetEntryStatusParams): EntryStatus {
  if (!entry || !entry.date) {
    return "empty";
  }

  if (isFutureDate(entry.date, today) && !!entry.goal) {
    return "planned";
  }

  const hasMorningCheckIn = entry.morningEnergy !== undefined;
  const hasEveningReflection =
    entry.eveningEngagement !== undefined &&
    entry.eveningProductivity !== undefined &&
    entry.goalCompleted !== undefined;

  if (hasEveningReflection && !isFutureDate(entry.date, today)) {
    return "completed";
  }

  if (hasMorningCheckIn && isSameDate(entry.date, today)) {
    return "in_progress";
  }

  if (isPastDate(entry.date, today)) {
    return "missed";
  }

  return "empty";
}