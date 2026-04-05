import Link from "next/link";
import { signup } from "../login/actions";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;

  return (
    <main>
      <h1>Sign up</h1>

      <form action={signup}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />

        <button type="submit">Create account</button>
      </form>

      {message ? <p>{message}</p> : null}

      <p>
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </main>
  );
}