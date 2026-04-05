import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { signout } from "../login/actions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Signed in as: {user.email}</p>

      <form action={signout}>
        <button type="submit">Sign out</button>
      </form>
    </main>
  );
}