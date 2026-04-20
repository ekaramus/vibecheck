// src/features/entries/components/MorningEntryForm.tsx
"use client";

import { useEffect, useState } from "react";
import { useEntryByDate } from "../hooks/useEntryByDate";
import { useUpsertDailyEntry } from "../hooks/useUpsertDailyEntry";
import type { ReflectionLevel } from "../types";

type MorningEntryFormProps = {
  date: string;
};

const energyOptions: Array<{
  label: string;
  value: ReflectionLevel;
  description: string;
}> = [
  { label: "Low", value: -1, description: "Slow start, low energy" },
  { label: "Neutral", value: 0, description: "Steady, balanced" },
  { label: "High", value: 1, description: "Focused, ready to go" },
];

export function MorningEntryForm({ date }: MorningEntryFormProps) {
  const entryQuery = useEntryByDate(date);
  const upsertMutation = useUpsertDailyEntry();

  const [goal, setGoal] = useState("");
  const [morningEnergy, setMorningEnergy] = useState<
    ReflectionLevel | undefined
  >(undefined);
  const [morningCompleted, setMorningCompleted] = useState<boolean | undefined>(
    undefined,
  );
  const [hasInitialized, setHasInitialized] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!entryQuery.data || hasInitialized) {
      return;
    }

    setGoal(entryQuery.data.goal ?? "");
    setMorningEnergy(entryQuery.data.morningEnergy);
    setMorningCompleted(entryQuery.data.morningCompleted);
    setHasInitialized(true);
  }, [entryQuery.data, hasInitialized]);

  useEffect(() => {
    if (entryQuery.data === null && !hasInitialized && entryQuery.isSuccess) {
      setHasInitialized(true);
    }
  }, [entryQuery.data, entryQuery.isSuccess, hasInitialized]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitError(null);
    setSuccessMessage(null);

    if (morningEnergy === undefined) {
      setSubmitError("Please select your morning energy.");
      return;
    }

    upsertMutation.mutate(
      {
        date,
        goal: goal.trim() || undefined,
        morningEnergy,
        morningCompleted: true,
      },
      {
        onSuccess: () => {
          setMorningCompleted(true);
          setSuccessMessage("Morning check-in saved.");
        },
        onError: (error) => {
          setSubmitError(error.message);
        },
      },
    );
  };

  if (entryQuery.isLoading) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
        Loading today&apos;s entry...
      </div>
    );
  }

  if (entryQuery.isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        Failed to load today&apos;s entry: {entryQuery.error.message}
      </div>
    );
  }

  const isSubmitting = upsertMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label
          htmlFor="goal"
          className="block text-sm font-medium text-neutral-800"
        >
          Goal for today
          <span className="ml-2 text-xs font-normal text-neutral-500">
            optional
          </span>
        </label>
        <input
          id="goal"
          name="goal"
          type="text"
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
          placeholder="What would make today feel successful?"
          disabled={isSubmitting}
          className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-500 focus:ring-2 focus:ring-neutral-200 disabled:cursor-not-allowed disabled:bg-neutral-100"
        />
      </div>

      <fieldset className="space-y-3" disabled={isSubmitting}>
        <legend className="text-sm font-medium text-neutral-800">
          Morning energy <span className="text-red-500">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-3">
          {energyOptions.map((option) => {
            const selected = morningEnergy === option.value;

            return (
              <label
                key={option.value}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  selected
                    ? "border-neutral-900 bg-neutral-900 text-white shadow-sm"
                    : "border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400"
                }`}
              >
                <input
                  type="radio"
                  name="morningEnergy"
                  checked={selected}
                  onChange={() => setMorningEnergy(option.value)}
                  className="sr-only"
                />
                <div className="space-y-1">
                  <div className="text-sm font-semibold">{option.label}</div>
                  <div
                    className={`text-xs ${
                      selected ? "text-neutral-200" : "text-neutral-500"
                    }`}
                  >
                    {option.description}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </fieldset>

      {morningCompleted ? (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Morning check-in completed.
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting || entryQuery.isLoading}
          className="inline-flex min-w-[220px] items-center justify-center rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-400"
        >
          {isSubmitting ? "Saving..." : "Done with morning check-in"}
        </button>

        <div className="min-h-[20px] text-sm">
          {submitError ? (
            <p className="text-red-600">{submitError}</p>
          ) : successMessage ? (
            <p className="text-green-600">{successMessage}</p>
          ) : null}
        </div>
      </div>
    </form>
  );
}