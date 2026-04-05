import { createClient } from "@/shared/lib/supabase/server";
import type { CreateDailyEntryInput, DailyEntry } from "../types";
import {
  mapCreateInputToInsertRow,
  mapRowToDailyEntry,
  type DailyEntryRow,
} from "./mappers";

export async function upsertDailyEntry(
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
    throw new Error("User must be authenticated to upsert a daily entry.");
  }

  const payload = mapCreateInputToInsertRow(input, user.id);

  const { data, error } = await supabase
    .from("daily_entries")
    .upsert(payload, { onConflict: "user_id,date" })
    .select("*")
    .single();

  if (error) {
    throw new Error(`Failed to upsert daily entry: ${error.message}`);
  }

  return mapRowToDailyEntry(data as DailyEntryRow);
}