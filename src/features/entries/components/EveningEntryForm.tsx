"use client";

import { useEffect, useState } from "react";
import { useEntryByDate } from "../hooks/useEntryByDate";
import { useUpsertDailyEntry } from "../hooks/useUpsertDailyEntry";
import type { ReflectionLevel } from "../types";

type EveningEntryFormProps = {
  date: string;
};

const engagementOptions: Array<{
  label: string;
  value: ReflectionLevel;
  description: string;
}> = [
  { label: "Bored", value: -1, description: "Low engagement" },
  { label: "Neutral", value: 0, description: "Mixed or steady" },
  { label: "Empowered", value: 1, description: "Motivated and engaged" },
];

const productivityOptions: Array<{
  label: string;
  value: ReflectionLevel;
  description: string;
}> = [
  { label: "Blocked", value: -1, description: "Difficult to make progress" },
  { label: "Neutral", value: 0, description: "Some progress, some friction" },
  { label: "Productive", value: 1, description: "Good progress today" },
];

export function EveningEntryForm({ date }: EveningEntryFormProps) {
  const entryQuery = useEntryByDate(date);
  const upsertMutation = useUpsertDailyEntry();

  const [goalCompleted, setGoalCompleted] = useState<boolean | undefined>(
    undefined,
  );
  const [eveningEngagement, setEveningEngagement] = useState<
    ReflectionLevel | undefined
  >(undefined);
  const [eveningProductivity, setEveningProductivity] = useState<
    ReflectionLevel | undefined
  >(undefined);
  const [eveningCompleted, setEveningCompleted] = useState<boolean | undefined>(
    undefined,
  );

  const [hasInitialized, setHasInitialized] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!entryQuery.data || hasInitialized) {
      return;
    }

    setGoalCompleted(entryQuery.data.goalCompleted);
    setEveningEngagement(entryQuery.data.eveningEngagement);
    setEveningProductivity(entryQuery.data.eveningProductivity);
    setEveningCompleted(entryQuery.data.eveningCompleted);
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

    if (goalCompleted === undefined) {
      setSubmitError("Please select whether you completed your goal.");
      return;
    }

    if (eveningEngagement === undefined) {
      setSubmitError("Please select your evening engagement.");
      return;
    }

    if (eveningProductivity === undefined) {
      setSubmitError("Please select your evening productivity.");
      return;
    }

    upsertMutation.mutate(
      {
        date,
        goalCompleted,
        eveningEngagement,
        eveningProductivity,
        eveningCompleted: true,
      },
      {
        onSuccess: () => {
          setEveningCompleted(true);
          setSuccessMessage("Evening reflection saved.");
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
      <fieldset className="space-y-3" disabled={isSubmitting}>
        <legend className="text-sm font-medium text-neutral-800">
          Did you complete your goal? <span className="text-red-500">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          <label
            className={`cursor-pointer rounded-xl border p-4 transition ${
              goalCompleted === true
                ? "border-neutral-900 bg-neutral-900 text-white shadow-sm"
                : "border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400"
            }`}
          >
            <input
              type="radio"
              name="goalCompleted"
              checked={goalCompleted === true}
              onChange={() => setGoalCompleted(true)}
              className="sr-only"
              aria-label="Yes"
            />
            <div className="space-y-1">
              <div className="text-sm font-semibold">Yes</div>
              <div
                className={`text-xs ${
                  goalCompleted === true ? "text-neutral-200" : "text-neutral-500"
                }`}
              >
                I achieved what I wanted today
              </div>
            </div>
          </label>

          <label
            className={`cursor-pointer rounded-xl border p-4 transition ${
              goalCompleted === false
                ? "border-neutral-900 bg-neutral-900 text-white shadow-sm"
                : "border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400"
            }`}
          >
            <input
              type="radio"
              name="goalCompleted"
              checked={goalCompleted === false}
              onChange={() => setGoalCompleted(false)}
              className="sr-only"
              aria-label="No"
            />
            <div className="space-y-1">
              <div className="text-sm font-semibold">No</div>
              <div
                className={`text-xs ${
                  goalCompleted === false ? "text-neutral-200" : "text-neutral-500"
                }`}
              >
                I did not fully achieve it today
              </div>
            </div>
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-3" disabled={isSubmitting}>
        <legend className="text-sm font-medium text-neutral-800">
          Evening engagement <span className="text-red-500">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-3">
          {engagementOptions.map((option) => {
            const selected = eveningEngagement === option.value;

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
                  name="eveningEngagement"
                  checked={selected}
                  onChange={() => setEveningEngagement(option.value)}
                  className="sr-only"
                  aria-label={`${option.label} engagement`}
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

      <fieldset className="space-y-3" disabled={isSubmitting}>
        <legend className="text-sm font-medium text-neutral-800">
          Evening productivity <span className="text-red-500">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-3">
          {productivityOptions.map((option) => {
            const selected = eveningProductivity === option.value;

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
                  name="eveningProductivity"
                  checked={selected}
                  onChange={() => setEveningProductivity(option.value)}
                  className="sr-only"
                  aria-label={`${option.label} productivity`}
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

      {eveningCompleted ? (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Evening reflection completed.
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting || entryQuery.isLoading}
          className="inline-flex min-w-[220px] items-center justify-center rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-400"
        >
          {isSubmitting ? "Saving..." : "Done with evening reflection"}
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