"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateDailyEntryInput, DailyEntry } from "../types";
import { entryQueryKeys } from "./queryKeys";

async function saveEntry(input: CreateDailyEntryInput): Promise<DailyEntry> {
  
    const response1 = await fetch("/api/entries/by-date?date=2026-04-05");

    const text = await response1.text();
    console.log("status:", response1.status);
    console.log("body:", text);
  
  
    const response = await fetch("/api/entries/upsert", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  const result = (await response.json()) as {
    data?: DailyEntry;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(result.error ?? "Failed to save entry");
  }

  if (!result.data) {
    throw new Error("No entry returned from upsert");
  }

  return result.data;
}

export function useUpsertDailyEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveEntry,
    onSuccess: (savedEntry) => {
      queryClient.invalidateQueries({
        queryKey: entryQueryKeys.byDate(savedEntry.date),
      });

      queryClient.invalidateQueries({
        queryKey: entryQueryKeys.all,
      });
    },
  });
}