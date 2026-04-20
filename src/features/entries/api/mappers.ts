import type {
  CreateDailyEntryInput,
  DailyEntry,
  ReflectionLevel,
  UpdateDailyEntryInput,
} from "../types";

type DailyEntryRow = {
  id: number;
  user_id: string;
  date: string;
  goal: string | null;
  goal_completed: boolean | null;
  morning_energy: number | null;
  evening_engagement: number | null;
  evening_productivity: number | null;
  morning_completed: boolean | null;
  evening_completed: boolean | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

type DailyEntryInsertRow = {
  user_id: string;
  date: string;
  goal?: string | null;
  goal_completed?: boolean | null;
  morning_energy?: ReflectionLevel | null;
  evening_engagement?: ReflectionLevel | null;
  evening_productivity?: ReflectionLevel | null;
  morning_completed?: boolean | null;
  evening_completed?: boolean | null;
  notes?: string | null;
};

type DailyEntryUpdateRow = Partial<DailyEntryInsertRow> & {
  updated_at: string;
};

export function mapRowToDailyEntry(row: DailyEntryRow): DailyEntry {
  return {
    id: String(row.id),
    date: row.date,
    goal: row.goal ?? undefined,
    goalCompleted: row.goal_completed ?? undefined,
    morningEnergy: (row.morning_energy as ReflectionLevel | null) ?? undefined,
    eveningEngagement:
      (row.evening_engagement as ReflectionLevel | null) ?? undefined,
    eveningProductivity:
      (row.evening_productivity as ReflectionLevel | null) ?? undefined,
    morningCompleted: row.morning_completed ?? undefined,
    eveningCompleted: row.evening_completed ?? undefined,
    notes: row.notes ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapCreateInputToInsertRow(
  input: CreateDailyEntryInput,
  userId: string,
): DailyEntryInsertRow {
  return {
    user_id: userId,
    date: input.date,
    goal: input.goal ?? null,
    goal_completed: input.goalCompleted ?? null,
    morning_energy: input.morningEnergy ?? null,
    evening_engagement: input.eveningEngagement ?? null,
    evening_productivity: input.eveningProductivity ?? null,
    morning_completed: input.morningCompleted ?? null,
    evening_completed: input.eveningCompleted ?? null,
    notes: input.notes ?? null,
  };
}

export function mapUpdateInputToUpdateRow(
  updates: UpdateDailyEntryInput,
): DailyEntryUpdateRow {
  const payload: DailyEntryUpdateRow = {
    updated_at: new Date().toISOString(),
  };

  if ("goal" in updates) payload.goal = updates.goal ?? null;
  if ("goalCompleted" in updates) {
    payload.goal_completed = updates.goalCompleted ?? null;
  }
  if ("morningEnergy" in updates) {
    payload.morning_energy = updates.morningEnergy ?? null;
  }
  if ("eveningEngagement" in updates) {
    payload.evening_engagement = updates.eveningEngagement ?? null;
  }
  if ("eveningProductivity" in updates) {
    payload.evening_productivity = updates.eveningProductivity ?? null;
  }
  if ("morningCompleted" in updates) {
    payload.morning_completed = updates.morningCompleted ?? null;
  }
  if ("eveningCompleted" in updates) {
    payload.evening_completed = updates.eveningCompleted ?? null;
  }
  if ("notes" in updates) payload.notes = updates.notes ?? null;

  return payload;
}

export type { DailyEntryInsertRow, DailyEntryRow, DailyEntryUpdateRow };