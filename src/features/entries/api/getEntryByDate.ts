import { createClient } from "@/shared/lib/supabase/server";
import type { DailyEntry } from "../types";
import { mapRowToDailyEntry, type DailyEntryRow } from "./mappers";

export async function getEntryByDate(date: string): Promise<DailyEntry | null> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw new Error(`Failed to get authenticated user: ${userError.message}`);
  }

  if (!user) {
    throw new Error("User must be authenticated to read daily entries.");
  }

  const { data, error } = await supabase
    .from("daily_entries")
    .select("*")
    .eq("user_id", user.id)
    .eq("date", date)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch entry for ${date}: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return mapRowToDailyEntry(data as DailyEntryRow);
}