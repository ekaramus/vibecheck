"use client";

import { useMemo } from "react";
import { useEntryByDate } from "./useEntryByDate";

type UseTodayEntryOptions = {
  dateOverride?: string;
};

function getLocalDateString() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function useTodayEntry(options?: UseTodayEntryOptions) {
  const today = useMemo(() => {
    return options?.dateOverride ?? getLocalDateString();
  }, [options?.dateOverride]);

  const entryQuery = useEntryByDate(today);

  return {
    today,
    ...entryQuery,
  };
}