export function DashboardIntroCard() {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="space-y-3">
        <div className="space-y-1">
          <p className="text-sm font-medium text-neutral-500">How it works</p>
          <h2 className="text-lg font-semibold text-neutral-900">
            Keep the day simple
          </h2>
        </div>

        <ul className="space-y-2 text-sm text-neutral-600">
          <li>• Start with a small goal and a morning energy check-in.</li>
          <li>• Return later for a short evening reflection.</li>
          <li>• History and analytics will build up over time.</li>
        </ul>
      </div>
    </section>
  );
}