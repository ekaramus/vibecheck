"use client";

import { useQuery } from "@tanstack/react-query";
import type { DailyEntry } from "../types";
import { entryQueryKeys } from "./queryKeys";

type UseEntriesByDateRangeParams = {
  dateFrom: string;
  dateTo: string;
};

async function fetchEntriesByDateRange({
  dateFrom,
  dateTo,
}: UseEntriesByDateRangeParams): Promise<DailyEntry[]> {
  const searchParams = new URLSearchParams({
    dateFrom,
    dateTo,
  });

  const response = await fetch(`/api/entries/range?${searchParams.toString()}`, {
    method: "GET",
    credentials: "include",
  });

  const result = (await response.json()) as {
    data?: DailyEntry[];
    error?: string;
  };

  if (!response.ok) {
    throw new Error(result.error ?? "Failed to fetch entries");
  }

  return result.data ?? [];
}

export function useEntriesByDateRange({
  dateFrom,
  dateTo,
}: UseEntriesByDateRangeParams) {
  return useQuery({
    queryKey: entryQueryKeys.byRange(dateFrom, dateTo),
    queryFn: () => fetchEntriesByDateRange({ dateFrom, dateTo }),
    enabled: Boolean(dateFrom && dateTo),
  });
}