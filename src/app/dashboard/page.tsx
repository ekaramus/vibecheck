import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { MorningEntryForm } from "@/features/entries/components/MorningEntryForm";
import { EveningEntryForm } from "@/features/entries/components/EveningEntryForm";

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
            Good morning
          </h1>
          <p className="max-w-2xl text-sm text-neutral-600">
            Start your day with a small check-in. Set a goal if you want to, and
            capture your current energy level.
          </p>
          <p className="text-xs text-neutral-500">Signed in as: {user.email}</p>
        </header>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-semibold text-neutral-900">
              Morning check-in
            </h2>
            <p className="text-sm text-neutral-600">
              Keep it simple. A written goal is optional, but your morning energy
              is required.
            </p>
          </div>

          <MorningEntryForm date={today} />
        </section>

         <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-semibold text-neutral-900">
              Evening reflection
            </h2>
            <p className="text-sm text-neutral-600">
              Reflect on whether you achieved your goal and how the day felt in
              terms of engagement and productivity.
            </p>
          </div>

          <EveningEntryForm date={today} />
        </section>
        
      </div>
    </main>
  );
}