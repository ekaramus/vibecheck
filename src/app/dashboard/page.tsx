import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { getEntryByDate } from "@/features/entries/api/getEntryByDate";
import { DailyFlow } from "@/features/entries/components/DailyFlow";
import { DashboardHeader } from "@/features/entries/components/DashboardHeader";
import { DashboardIntroCard } from "@/features/entries/components/DashboardIntroCard";
import { TodayStatusCard } from "@/features/entries/components/TodayStatusCard";
import { getDailyFlowState } from "@/features/entries/lib/getDailyFlowState";
import { TodayEntryWidget } from "@/features/entries/components/TodayEntryWidget";

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

function getDateLabel(date: string) {
  const parsed = new Date(`${date}T12:00:00`);
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const today = getTodayDateString();
  const dateLabel = getDateLabel(today);

  const entry = await getEntryByDate(today);
  const flowState = getDailyFlowState(entry);

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <DashboardHeader email={user.email} dateLabel={dateLabel} />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
          <div className="min-w-0">
            <section className="space-y-3">
              <div className="space-y-1">
                <p className="text-sm font-medium text-neutral-500">Today</p>
                <h2 className="text-xl font-semibold text-neutral-900">
                  Your current daily flow
                </h2>
                <p className="text-sm text-neutral-600">
                  The dashboard highlights the most relevant next step based on
                  the current state of today’s entry.
                </p>
              </div>

              <DailyFlow date={today} />
            </section>
          </div>

          <aside className="flex min-w-0 flex-col gap-6">
            <TodayStatusCard state={flowState} />
            <TodayEntryWidget />
            <DashboardIntroCard />
          </aside>
        </div>
      </div>
    </main>
  );
}