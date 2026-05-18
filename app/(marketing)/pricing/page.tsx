import Link from "next/link";

const tiers = [
  {
    name: "Individual",
    price: "$149",
    cadence: "one-time device deposit (placeholder)",
    highlight: false,
    bullets: ["1 handheld unit", "Personal dashboard", "Email support"],
  },
  {
    name: "Clinical pilot",
    price: "$2.4k",
    cadence: "/ site / month (placeholder)",
    highlight: true,
    bullets: ["Up to 25 seats", "CSV export", "Onboarding workshop"],
  },
  {
    name: "Research network",
    price: "Custom",
    cadence: "enterprise (placeholder)",
    highlight: false,
    bullets: ["Multi-site governance", "Raw signal API", "Dedicated success"],
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Pricing
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          Illustrative tiers while TremorTracker is in prototype. Final packaging will depend on
          regulatory class and distribution partners.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`flex flex-col rounded-3xl border p-8 shadow-sm ${
              tier.highlight
                ? "border-teal-500 bg-teal-50/60 ring-2 ring-teal-500/30 dark:border-teal-400 dark:bg-teal-950/30 dark:ring-teal-400/20"
                : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
            }`}
          >
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{tier.name}</h2>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-semibold text-slate-900 dark:text-slate-50">
                {tier.price}
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400">{tier.cadence}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              {tier.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-teal-600 dark:text-teal-400">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <Link
              href="/signin"
              className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-center text-sm font-semibold transition ${
                tier.highlight
                  ? "bg-teal-600 text-white hover:bg-teal-500"
                  : "border border-slate-300 text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              Join waitlist (demo)
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <table className="w-full min-w-[520px] text-left text-sm">
          <caption className="border-b border-slate-200 px-6 py-4 text-left text-base font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
            Feature comparison (placeholder)
          </caption>
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3">Capability</th>
              <th className="px-6 py-3">Individual</th>
              <th className="px-6 py-3">Clinical pilot</th>
              <th className="px-6 py-3">Research</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {[
              ["Tremor frequency trends", "✓", "✓", "✓"],
              ["Multi-user clinic roles", "—", "✓", "✓"],
              ["Audit log retention (90d)", "—", "✓", "✓"],
              ["Raw waveform archive", "—", "Add-on", "✓"],
            ].map(([cap, a, b, c]) => (
              <tr key={cap as string} className="text-slate-700 dark:text-slate-300">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                  {cap}
                </td>
                <td className="px-6 py-4">{a}</td>
                <td className="px-6 py-4">{b}</td>
                <td className="px-6 py-4">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
