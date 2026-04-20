export type EntryStatus = "empty" | "planned" | "in_progress" | "completed" | "missed";

export type ReflectionLevel = -1 | 0 | 1; // low/negative, neutral, high/positive depending on context

export interface DailyEntry {
  id: string;
  date: string;
  goal?: string;
  goalCompleted?: boolean;
  morningEnergy?: ReflectionLevel;
  eveningEngagement?: ReflectionLevel; // bored -> empowered
  eveningProductivity?: ReflectionLevel; // blocked -> productive
  morningCompleted?: boolean;
  eveningCompleted?: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDailyEntryInput {
  date: string;
  goal?: string;
  goalCompleted?: boolean;
  morningEnergy?: ReflectionLevel;
  eveningEngagement?: ReflectionLevel;
  eveningProductivity?: ReflectionLevel;
  morningCompleted?: boolean;
  eveningCompleted?: boolean;
  notes?: string;
}

export interface UpdateDailyEntryInput extends Partial<CreateDailyEntryInput> {}

export interface EntryFilters {
  status?: EntryStatus;
  dateFrom?: string;
  dateTo?: string;
}