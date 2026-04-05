import { createClient } from "@/shared/lib/supabase/server";
import type { DailyEntry, UpdateDailyEntryInput } from "../types";
import {
  mapRowToDailyEntry,
  mapUpdateInputToUpdateRow,
  type DailyEntryRow,
} from "./mappers";

type UpdateDailyEntryParams = {
  date: string;
  updates: UpdateDailyEntryInput;
};

export async function updateDailyEntry({
  date,
  updates,
}: UpdateDailyEntryParams): Promise<DailyEntry> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw new Error(`Failed to get authenticated user: ${userError.message}`);
  }

  if (!user) {
    throw new Error("User must be authenticated to update a daily entry.");
  }

  const payload = mapUpdateInputToUpdateRow(updates);

  const { data, error } = await supabase
    .from("daily_entries")
    .update(payload)
    .eq("user_id", user.id)
    .eq("date", date)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to update daily entry for ${date}: ${error.message}`);
  }

  return mapRowToDailyEntry(data as DailyEntryRow);
}