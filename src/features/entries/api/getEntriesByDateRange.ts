import { createClient } from "@/shared/lib/supabase/server";
import type { DailyEntry } from "../types";
import { mapRowToDailyEntry, type DailyEntryRow } from "./mappers";

type GetEntriesByDateRangeParams = {
  dateFrom: string;
  dateTo: string;
};

export async function getEntriesByDateRange({
  dateFrom,
  dateTo,
}: GetEntriesByDateRangeParams): Promise<DailyEntry[]> {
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
    .gte("date", dateFrom)
    .lte("date", dateTo)
    .order("date", { ascending: true });

  if (error) {
    throw new Error(
      `Failed to fetch entries between ${dateFrom} and ${dateTo}: ${error.message}`,
    );
  }

  return (data ?? []).map((row) => mapRowToDailyEntry(row as DailyEntryRow));
}