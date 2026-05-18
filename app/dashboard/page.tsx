import { SimpleBarChart } from "@/components/charts/SimpleBarChart";
import { SimpleLineChart } from "@/components/charts/SimpleLineChart";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import {
  assessPlaceholderTremorData,
  sessionComparisonHz,
  weeklyTremorHz,
} from "@/lib/dashboard-placeholder";

function severityStyles(severity: "routine" | "elevated" | "seek_care") {
  switch (severity) {
    case "seek_care":
      return "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-50";
    case "elevated":
      return "border-yellow-200 bg-yellow-50 text-yellow-950 dark:border-yellow-500/30 dark:bg-yellow-950/35 dark:text-yellow-50";
    default:
      return "border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-500/30 dark:bg-teal-950/35 dark:text-teal-50";
  }
}

export default function DashboardPage() {
  const assessment = assessPlaceholderTremorData();

  return (
    <main className="mx-auto max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Session dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
            Demo visualization of tremor-frequency placeholders. Replace with live device ingestion
            when hardware and backend are ready.
          </p>
        </div>
      </div>

      <section
        className={`mt-10 rounded-3xl border p-6 sm:p-8 ${severityStyles(assessment.severity)}`}
      >
        <h2 className="text-lg font-semibold">Clinical routing suggestion (demo)</h2>
        <p className="mt-2 text-base font-medium">{assessment.headline}</p>
        <p className="mt-3 text-sm leading-relaxed opacity-95">{assessment.detail}</p>
        <p className="mt-4 text-sm font-semibold leading-relaxed">{assessment.recommendation}</p>
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <SimpleLineChart
          title="Rest tremor dominant frequency"
          subtitle="Seven-day rolling handheld sessions (placeholder Hz)."
          points={weeklyTremorHz.map(({ label, hz }) => ({ label, hz }))}
          concernThresholdHz={6}
        />
        <SimpleBarChart
          title="Session comparison"
          subtitle="Baseline vs. scheduled follow-ups (placeholder)."
          bars={sessionComparisonHz}
        />
      </div>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <h2 className="font-semibold text-slate-900 dark:text-slate-100">Recent readings</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[400px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500 dark:text-slate-400">
              <tr>
                <th className="pb-3 font-semibold">Day</th>
                <th className="pb-3 font-semibold">Dominant freq.</th>
                <th className="pb-3 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {weeklyTremorHz.map((row) => (
                <tr key={row.label} className="text-slate-700 dark:text-slate-300">
                  <td className="py-3 font-medium">{row.label}</td>
                  <td className="py-3">{row.hz.toFixed(1)} Hz</td>
                  <td className="py-3 text-slate-500 dark:text-slate-400">Synthetic demo row</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-10 max-w-3xl">
        <MedicalDisclaimer />
      </div>
    </main>
  );
}
