"use client";

import { useEntryByDate } from "../hooks/useEntryByDate";
import { getDailyFlowState } from "../lib/getDailyFlowState";
import { CompletedDaySummary } from "./CompletedDaySummary";
import { EveningEntryForm } from "./EveningEntryForm";
import { MorningEntryForm } from "./MorningEntryForm";

type DailyFlowProps = {
  date: string;
};

export function DailyFlow({ date }: DailyFlowProps) {
  const entryQuery = useEntryByDate(date);

  if (entryQuery.isLoading) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-neutral-600">Loading today&apos;s flow...</p>
      </div>
    );
  }

  if (entryQuery.isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm">
        <p className="text-sm text-red-700">
          Failed to load today&apos;s flow: {entryQuery.error.message}
        </p>
      </div>
    );
  }

  const entry = entryQuery.data;
  const flowState = getDailyFlowState(entry);

  if (flowState === "completed" && entry) {
    return <CompletedDaySummary entry={entry} />;
  }

  if (flowState === "evening") {
    return (
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="mb-6 space-y-1">
          <h2 className="text-xl font-semibold text-neutral-900">
            Evening reflection
          </h2>
          <p className="text-sm text-neutral-600">
            Your morning check-in is done. Close the day with a short reflection.
          </p>
        </div>

        <EveningEntryForm date={date} />
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1">
        <h2 className="text-xl font-semibold text-neutral-900">
          Morning check-in
        </h2>
        <p className="text-sm text-neutral-600">
          Start the day with your energy and an optional goal.
        </p>
      </div>

      <MorningEntryForm date={date} />
    </section>
  );
}