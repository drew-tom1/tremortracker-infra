import Link from "next/link";

type NavbarProps = {
  variant?: "marketing" | "app";
};

export function Navbar({ variant = "marketing" }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[color-mix(in_oklab,var(--background)_92%,transparent)] backdrop-blur-md dark:border-slate-800/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          TremorTracker
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link href="/faq" className="transition hover:text-teal-700 dark:hover:text-teal-400">
            FAQ
          </Link>
          <Link href="/pricing" className="transition hover:text-teal-700 dark:hover:text-teal-400">
            Pricing
          </Link>
          {variant === "marketing" ? (
            <Link
              href="/signin"
              className="rounded-full bg-teal-600 px-4 py-2 text-white shadow-sm transition hover:bg-teal-500"
            >
              Sign in
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/faq" className="transition hover:text-teal-700 dark:hover:text-teal-400">
                FAQ
              </Link>
              <span className="hidden text-slate-500 sm:inline">Dashboard</span>
              <form action="/api/auth/signout" method="post">
                <button
                  type="submit"
                  className="rounded-full border border-slate-300 px-4 py-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Sign out
                </button>
              </form>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
