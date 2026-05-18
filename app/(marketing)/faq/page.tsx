import type { Metadata } from "next";
import Link from "next/link";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "Parkinson's overview & FAQ",
  description:
    "What Parkinson's disease is, how resting tremor differs from everyday tremor, and how TremorTracker approaches structured sensing.",
};

const faqItems = [
  {
    q: "Is TremorTracker a medical diagnosis?",
    a: "TremorTracker is intended as an early detection aid—a way to surface tremor patterns over time—not a medical-grade diagnostic test. It does not replace clinical examination or laboratory workup. If your symptoms worsen, change quickly, or worry you, contact your physician promptly.",
  },
  {
    q: "What does ‘resting tremor’ mean?",
    a: "Resting tremor appears when muscles are relaxed and supported—such as hands resting in your lap—and often improves when you start a purposeful movement. That pattern differs from many benign tremors that show up mainly during action or posture.",
  },
  {
    q: "Can anxiety or caffeine cause tremor?",
    a: "Yes. Enhanced physiological tremor can be driven by stress, caffeine, fatigue, certain medications, and metabolic issues. That is one reason context matters: structured sessions, repeats over days, and clinical review help interpret changes.",
  },
  {
    q: "How could a handheld sensor help?",
    a: "In principle, an instrumented hold couples motion sensing with a repeatable protocol (quiet rest windows, consistent posture). Signal processing can summarize rhythmic energy in frequency bands associated with resting tremor and compare sessions over time—always as adjunct information, not a verdict.",
  },
  {
    q: "Who should I contact if I’m worried?",
    a: "If you have new neurological symptoms, schedule an evaluation with your primary care clinician or a neurologist—especially if tremor is asymmetric, progresses, or comes with slowness, stiffness, balance changes, or other neurological signs.",
  },
];

export default function FaqPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-300">
        Education
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Parkinson&apos;s overview &amp; FAQ
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
        A plain-language primer on Parkinson&apos;s-related tremor and how TremorTracker is{" "}
        <em>designed</em> to frame measurements—not to replace clinicians.
      </p>

      <section className="mt-14 space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          What is Parkinson&apos;s disease?
        </h2>
        <div className="space-y-4 text-slate-700 dark:text-slate-300">
          <p className="leading-relaxed">
            Parkinson&apos;s disease (PD) is a progressive neurological disorder that affects
            movement. It is linked to loss of dopamine-producing neurons in a part of the brain
            involved in coordinating smooth, automatic motions. People with PD may experience a mix
            of motor symptoms—commonly discussed examples include slowness of movement
            (bradykinesia), muscle stiffness (rigidity), balance changes, and tremor—as well as a
            wide range of non-motor symptoms that vary person to person.
          </p>
          <p className="leading-relaxed">
            Diagnosis is clinical: doctors synthesize history, examination findings, and sometimes
            imaging or response to medication. There is no single lab result that proves PD in every
            case, which is why consumer devices must be careful not to imply certainty from motion
            traces alone.
          </p>
        </div>
      </section>

      <section className="mt-14 space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Tremor in PD versus “normal” tremor
        </h2>
        <div className="space-y-4 text-slate-700 dark:text-slate-300">
          <p className="leading-relaxed">
            Almost everyone has a small amount of{" "}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              physiological tremor
            </strong>
            —a fine ripple that can increase with fatigue, stress, or caffeine. It often appears or
            intensifies when you hold a posture or use your hands for precise tasks.
          </p>
          <p className="leading-relaxed">
            The tremor most associated with Parkinson&apos;s is typically described as a{" "}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              resting tremor
            </strong>
            : noticeable when the limb is relaxed and supported, with partial improvement when the
            limb engages in purposeful movement. Classic teaching references a rough frequency band
            around roughly{" "}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              4–6 Hz
            </strong>{" "}
            for PD resting tremor, though real-world recordings vary with posture, medication,
            counter-movements, and measurement setup.
          </p>
          <p className="leading-relaxed">
            Importantly, overlap exists—some tremors are mixed or difficult to classify without an
            examination—so TremorTracker emphasizes{" "}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              longitudinal trends under a fixed protocol
            </strong>{" "}
            plus routing prompts to professionals rather than a single-session label.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <table className="w-full text-left text-sm">
            <caption className="border-b border-slate-200 px-5 py-4 text-left text-sm font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
              Conceptual comparison (not a diagnostic checklist)
            </caption>
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Dimension</th>
                <th className="px-5 py-3">Physiological / enhanced tremor</th>
                <th className="px-5 py-3">Parkinsonian resting tremor (typical teaching)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              <tr>
                <td className="px-5 py-4 font-medium text-slate-900 dark:text-slate-100">Setting</td>
                <td className="px-5 py-4">Often posture or action-heavy tasks</td>
                <td className="px-5 py-4">Prominent at rest; may ease with voluntary movement</td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-medium text-slate-900 dark:text-slate-100">
                  Frequency feel
                </td>
                <td className="px-5 py-4">Often higher frequency, finer amplitude (varies)</td>
                <td className="px-5 py-4">Often described around ~4–6 Hz (varies)</td>
              </tr>
              <tr>
                <td className="px-5 py-4 font-medium text-slate-900 dark:text-slate-100">
                  Context cues
                </td>
                <td className="px-5 py-4">Stress, caffeine, some medicines, thyroid issues, etc.</td>
                <td className="px-5 py-4">Exam findings like slowness/rigidity may co-exist</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          How TremorTracker approaches differentiation
        </h2>
        <ul className="list-disc space-y-3 pl-5 text-slate-700 leading-relaxed dark:text-slate-300">
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              Structured protocol:
            </strong>{" "}
            Guided stillness windows reduce arbitrary differences between “random phone motion” and a
            repeatable resting-state capture.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              Frequency summaries:
            </strong>{" "}
            Spectral analysis characterizes rhythmic energy (your dashboard shows Hz placeholders)
            rather than relying on a subjective visual estimate.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              Longitudinal view:
            </strong>{" "}
            Comparing sessions highlights drift or stability—closer to how clinicians think about
            change over weeks than a single snapshot.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              Human-in-the-loop:
            </strong>{" "}
            Outputs steer users toward professional evaluation when demo thresholds are crossed;
            they do not confirm disease.
          </li>
        </ul>
      </section>

      <section className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Frequently asked questions
        </h2>
        <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {faqItems.map((item) => (
            <details
              key={item.q}
              className="group bg-white px-5 py-1 open:pb-4 dark:bg-slate-950 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="cursor-pointer list-none py-4 font-medium text-slate-900 outline-none marker:content-none dark:text-slate-100">
                <span className="flex items-start justify-between gap-3">
                  <span>{item.q}</span>
                  <span className="mt-0.5 shrink-0 text-slate-400 transition group-open:rotate-180 dark:text-slate-500">
                    <ChevronIcon />
                  </span>
                </span>
              </summary>
              <p className="pb-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
        <MedicalDisclaimer />
      </div>

      <p className="mt-10 text-center text-sm text-slate-600 dark:text-slate-400">
        <Link href="/" className="font-medium text-teal-700 hover:underline dark:text-teal-400">
          Back to home
        </Link>
      </p>
    </main>
  );
}

function ChevronIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden className="inline-block">
      <path
        fill="currentColor"
        d="M10 12.5 4.5 7h11L10 12.5Z"
      />
    </svg>
  );
}
