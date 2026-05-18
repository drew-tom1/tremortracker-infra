import Link from "next/link";
import { sanitizeRedirectPath } from "@/lib/safe-redirect";

type Props = {
  searchParams: Promise<{ next?: string | string[] }>;
};

export default async function SignInPage({ searchParams }: Props) {
  const sp = await searchParams;
  const nextPath = sanitizeRedirectPath(sp.next);

  return (
    <main className="mx-auto flex max-w-lg flex-col px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Sign in
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400">
        Placeholder authentication — submit any email and password to receive a session cookie and
        open the dashboard. No accounts are stored.
      </p>

      <form
        action="/api/auth/signin"
        method="post"
        className="mt-10 space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-950"
      >
        <input type="hidden" name="next" value={nextPath} />
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="you@example.org"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-background px-4 py-3 text-slate-900 outline-none ring-teal-500/30 placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 dark:border-slate-600 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Any text accepted"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-background px-4 py-3 text-slate-900 outline-none ring-teal-500/30 placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 dark:border-slate-600 dark:text-slate-100"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-teal-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
        >
          Continue to dashboard
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
        Wrong place?{" "}
        <Link href="/" className="font-medium text-teal-700 hover:underline dark:text-teal-400">
          Back to home
        </Link>
      </p>
    </main>
  );
}
