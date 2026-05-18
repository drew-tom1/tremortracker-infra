import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-teal-50/90 via-background to-background dark:border-slate-800 dark:from-teal-950/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-300">
              Early insight · Parkinson tremor research focus
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50">
              Hold the device. Capture tremor rhythm. See clarity in the dashboard.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              TremorTracker is designed as a handheld companion that records signals such as tremor
              frequency during a guided session. This site demonstrates the product shell: landing,
              sign-in, and an internal dashboard with placeholder analytics — not a regulated
              diagnostic output.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/signin"
                className="inline-flex items-center justify-center rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
              >
                Sign in to dashboard
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-900"
              >
                View pricing
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center justify-center rounded-full border border-dashed border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-900"
              >
                Parkinson&apos;s &amp; FAQ
              </Link>
            </div>
          </div>
          <div className="flex flex-1 justify-center lg:justify-end">
            <div className="relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <div className="mx-auto mb-4 h-40 w-28 rounded-2xl bg-gradient-to-b from-slate-200 to-slate-300 shadow-inner dark:from-slate-700 dark:to-slate-800" />
              <p className="text-center text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Device outline (concept)
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex gap-2">
                  <span className="text-teal-600 dark:text-teal-400">●</span>
                  Resting tremor frequency estimate (demo Hz values)
                </li>
                <li className="flex gap-2">
                  <span className="text-teal-600 dark:text-teal-400">●</span>
                  Session timestamps & trend comparison
                </li>
                <li className="flex gap-2">
                  <span className="text-teal-600 dark:text-teal-400">●</span>
                  Clinician-ready export (future)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          How a session fits together
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
          Users brace the sensor array lightly in hand while firmware samples motion. Cloud sync
          (stubbed here) would populate longitudinal charts and gentle guidance on when to involve
          specialists — always subservient to in-person medical judgment.
        </p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Calibrate",
              body: "Short stillness window establishes a personal noise floor.",
            },
            {
              step: "02",
              title: "Record",
              body: "Hold steady; peak tremor band energy is summarized into Hz-range buckets.",
            },
            {
              step: "03",
              title: "Review",
              body: "Dashboard contrasts sessions and surfaces talk-to-your-doctor prompts.",
            },
          ].map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
            >
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400">{item.step}</span>
              <h3 className="mt-2 font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
