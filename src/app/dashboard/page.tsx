import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { DailyFlow } from "@/features/entries/components/DailyFlow";

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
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

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="space-y-2">
          <p className="text-sm font-medium text-neutral-500">Dashboard</p>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Daily flow
          </h1>
          <p className="max-w-2xl text-sm text-neutral-600">
            The dashboard now guides today’s check-in flow based on the state of
            your entry.
          </p>
          <p className="text-xs text-neutral-500">Signed in as: {user.email}</p>
        </header>

        <DailyFlow date={today} />
      </div>
    </main>
  );
}