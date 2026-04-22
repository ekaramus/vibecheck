"use client";

import { useTodayEntry } from "../hooks/useTodayEntry";

function formatReflectionLabel(value: number | undefined) {
  if (value === 1) return "High / Positive";
  if (value === 0) return "Neutral";
  if (value === -1) return "Low / Negative";
  return "Not set";
}

function formatGoalCompletedLabel(value: boolean | undefined) {
  if (value === true) return "Yes";
  if (value === false) return "No";
  return "Not set";
}

export function TodayEntryWidget() {
  const { today, data, isLoading, isError, error } = useTodayEntry();

  if (isLoading) {
    return (
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-neutral-600">Loading today&apos;s entry...</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="rounded-2xl border border-red-200 bg-red-50 p-5 shadow-sm">
        <p className="text-sm text-red-700">
          Failed to load today&apos;s entry: {error.message}
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-neutral-500">Today&apos;s entry</p>
          <h2 className="text-lg font-semibold text-neutral-900">{today}</h2>
          <p className="text-sm text-neutral-600">
            A lightweight snapshot of the entry currently stored for today.
          </p>
        </div>

        {!data ? (
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
            <p className="text-sm text-neutral-700">
              No entry has been created for today yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Goal
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-900">
                {data.goal?.trim() ? data.goal : "No written goal"}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Morning energy
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-900">
                {formatReflectionLabel(data.morningEnergy)}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Goal completed
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-900">
                {formatGoalCompletedLabel(data.goalCompleted)}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Evening engagement
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-900">
                {formatReflectionLabel(data.eveningEngagement)}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:col-span-2">
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Evening productivity
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-900">
                {formatReflectionLabel(data.eveningProductivity)}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}