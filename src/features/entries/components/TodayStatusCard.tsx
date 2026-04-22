import type { DailyFlowState } from "../lib/getDailyFlowState";

type TodayStatusCardProps = {
  state: DailyFlowState;
};

function getStatusCopy(state: DailyFlowState) {
  switch (state) {
    case "morning":
      return {
        label: "Morning pending",
        description:
          "Your next step is to complete the morning check-in for today.",
      };
    case "evening":
      return {
        label: "Evening pending",
        description:
          "Your morning check-in is done. The next step is your evening reflection.",
      };
    case "completed":
      return {
        label: "Day completed",
        description:
          "Today’s check-ins are complete. You can review the summary below.",
      };
    default:
      return {
        label: "Unknown",
        description: "The current flow state could not be determined.",
      };
  }
}

export function TodayStatusCard({ state }: TodayStatusCardProps) {
  const status = getStatusCopy(state);

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="space-y-2">
        <p className="text-sm font-medium text-neutral-500">Today status</p>
        <h2 className="text-lg font-semibold text-neutral-900">
          {status.label}
        </h2>
        <p className="text-sm text-neutral-600">{status.description}</p>
      </div>
    </section>
  );
}