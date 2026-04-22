type DashboardHeaderProps = {
  email?: string;
  dateLabel: string;
};

export function DashboardHeader({
  email,
  dateLabel,
}: DashboardHeaderProps) {
  return (
    <header className="space-y-3">
      <div className="space-y-1">
        <p className="text-sm font-medium text-neutral-500">Dashboard</p>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Your day at a glance
        </h1>
        <p className="max-w-2xl text-sm text-neutral-600">
          Focus on one small goal, check in with your energy, and close the day
          with a short reflection.
        </p>
      </div>

      <div className="flex flex-col gap-1 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>{dateLabel}</p>
        <p>{email ? `Signed in as ${email}` : "Signed in"}</p>
      </div>
    </header>
  );
}