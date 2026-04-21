import type { DailyEntry } from "../types";

export type DailyFlowState = "morning" | "evening" | "completed";

function hasGoal(entry: Partial<DailyEntry> | null | undefined) {
  return Boolean(entry?.goal?.trim());
}

function isMorningComplete(entry: Partial<DailyEntry> | null | undefined) {
  return (
    entry?.morningEnergy !== undefined &&
    (entry.morningCompleted === true || hasGoal(entry))
  );
}

function isEveningComplete(entry: Partial<DailyEntry> | null | undefined) {
  return (
    entry?.goalCompleted !== undefined &&
    (
      entry.eveningCompleted === true ||
      (
        entry.eveningEngagement !== undefined &&
        entry.eveningProductivity !== undefined
      )
    )
  );
}

export function getDailyFlowState(
  entry: Partial<DailyEntry> | null | undefined,
): DailyFlowState {
  if (isEveningComplete(entry)) {
    return "completed";
  }

  if (isMorningComplete(entry)) {
    return "evening";
  }

  return "morning";
}