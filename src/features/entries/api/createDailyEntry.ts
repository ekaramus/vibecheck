import { createClient } from "@/shared/lib/supabase/server";
import type { CreateDailyEntryInput, DailyEntry } from "../types";
import {
  mapCreateInputToInsertRow,
  mapRowToDailyEntry,
  type DailyEntryRow,
} from "./mappers";

export async function createDailyEntry(
  input: CreateDailyEntryInput,
): Promise<DailyEntry> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw new Error(`Failed to get authenticated user: ${userError.message}`);
  }

  if (!user) {
    throw new Error("User must be authenticated to create a daily entry.");
  }

  const payload = mapCreateInputToInsertRow(input, user.id);

  const { data, error } = await supabase
    .from("daily_entries")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to create daily entry: ${error.message}`);
  }

  return mapRowToDailyEntry(data as DailyEntryRow);
}