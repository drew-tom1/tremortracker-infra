import Link from "next/link";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50/80 py-10 dark:border-slate-800 dark:bg-slate-950/50">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold text-slate-900 dark:text-slate-100">TremorTracker</p>
            <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
              Handheld sensing for resting tremor signals — paired with a web dashboard for trends
              (demo data shown here).
            </p>
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <Link href="/faq" className="hover:text-teal-700 dark:hover:text-teal-400">
              FAQ
            </Link>
            <Link href="/pricing" className="hover:text-teal-700 dark:hover:text-teal-400">
              Pricing
            </Link>
            <Link href="/signin" className="hover:text-teal-700 dark:hover:text-teal-400">
              Sign in
            </Link>
          </div>
        </div>
        <MedicalDisclaimer />
      </div>
    </footer>
  );
}
