export type EntryStatus = "not_started" | "planned" | "in_progress" | "completed" | "missed";

export type ReflectionLevel = -1 | 0 | 1; // low/negative, neutral, high/positive depending on context
export interface DailyEntry {
  id: string;
  date: string;
  intent?: string;
  goal?: string;
  goalCompleted?: boolean;
  morningEnergy?: ReflectionLevel;
  eveningEngagement?: ReflectionLevel; // bored -> empowered
  eveningProductivity?: ReflectionLevel; // blocked -> productive
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDailyEntryInput {
  date: string;
  intent: string;
  goal: string;
  goalCompleted?: boolean;
  morningEnergy?: ReflectionLevel;
  eveningEngagement?: ReflectionLevel;
  eveningProductivity?: ReflectionLevel;
  notes?: string;
}

export interface UpdateDailyEntryInput extends Partial<CreateDailyEntryInput> {}

export interface EntryFilters {
  status?: EntryStatus;
  dateFrom?: string;
  dateTo?: string;
}