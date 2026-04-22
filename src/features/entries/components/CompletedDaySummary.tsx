import type { DailyEntry } from "../types";

type CompletedDaySummaryProps = {
  entry: DailyEntry;
};

function getGoalResultLabel(goalCompleted: boolean | undefined) {
  if (goalCompleted === true) return "Completed";
  if (goalCompleted === false) return "Not completed";
  return "Not set";
}

function getReflectionLabel(value: number | undefined) {
  if (value === 1) return "High / Positive";
  if (value === 0) return "Neutral";
  if (value === -1) return "Low / Negative";
  return "Not set";
}

export function CompletedDaySummary({ entry }: CompletedDaySummaryProps) {
  return (
    <section className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">
      <div className="mb-4 space-y-1">
        <p className="text-sm font-medium text-green-700">Today complete</p>
        <h2 className="text-xl font-semibold text-neutral-900">
          Your daily check-ins are done
        </h2>
        <p className="text-sm text-neutral-700">
          You can review today’s outcome below.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-green-100 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
            Goal result
          </p>
          <p className="mt-2 text-sm font-semibold text-neutral-900">
            {getGoalResultLabel(entry.goalCompleted)}
          </p>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
            Engagement
          </p>
          <p className="mt-2 text-sm font-semibold text-neutral-900">
            {getReflectionLabel(entry.eveningEngagement)}
          </p>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
            Productivity
          </p>
          <p className="mt-2 text-sm font-semibold text-neutral-900">
            {getReflectionLabel(entry.eveningProductivity)}
          </p>
        </div>
      </div>
    </section>
  );
}