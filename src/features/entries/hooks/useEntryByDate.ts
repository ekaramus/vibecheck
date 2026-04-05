"use client";

import { useQuery } from "@tanstack/react-query";
import type { DailyEntry } from "../types";
import { entryQueryKeys } from "./queryKeys";

async function fetchEntryByDate(date: string): Promise<DailyEntry | null> {
  const response = await fetch(
    `/api/entries/by-date?date=${encodeURIComponent(date)}`,
    {
      method: "GET",
      credentials: "include",
    },
  );

  const result = (await response.json()) as {
    data?: DailyEntry | null;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(result.error ?? "Failed to fetch entry");
  }

  return result.data ?? null;
}

export function useEntryByDate(date: string) {
  return useQuery({
    queryKey: entryQueryKeys.byDate(date),
    queryFn: () => fetchEntryByDate(date),
    enabled: Boolean(date),
  });
}