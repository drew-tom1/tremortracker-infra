/** Synthetic readings for UI only — not clinical data. */

export const weeklyTremorHz = [
  { label: "Mon", hz: 4.2 },
  { label: "Tue", hz: 4.8 },
  { label: "Wed", hz: 5.1 },
  { label: "Thu", hz: 5.9 },
  { label: "Fri", hz: 6.3 },
  { label: "Sat", hz: 5.4 },
  { label: "Sun", hz: 5.0 },
];

export const sessionComparisonHz = [
  { label: "Baseline", hz: 4.1 },
  { label: "Week 2", hz: 4.9 },
  { label: "This session", hz: 6.2 },
];

const THRESHOLD_HZ = 6;

export type PlaceholderAssessment = {
  headline: string;
  detail: string;
  severity: "routine" | "elevated" | "seek_care";
  recommendation: string;
};

export function assessPlaceholderTremorData(): PlaceholderAssessment {
  const recent = weeklyTremorHz.slice(-3).map((p) => p.hz);
  const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const peak = Math.max(...weeklyTremorHz.map((p) => p.hz));

  if (peak >= THRESHOLD_HZ || avg >= THRESHOLD_HZ - 0.25) {
    return {
      headline: "Elevated tremor band (demo)",
      detail:
        "Placeholder analytics suggest readings near or above the demo threshold. In a real product this would combine posture, rest tremor context, and clinician-defined norms.",
      severity: "seek_care",
      recommendation:
        "Share these trends with a neurologist or movement-disorder specialist for interpretation. This dashboard does not replace examination or diagnosis.",
    };
  }

  if (avg >= THRESHOLD_HZ - 1) {
    return {
      headline: "Borderline pattern (demo)",
      detail:
        "Average recent readings are somewhat elevated versus the demo baseline. Continue structured sessions and watch for sustained changes.",
      severity: "elevated",
      recommendation:
        "Consider discussing timing of a clinical visit with your doctor if symptoms progress or interfere with daily activities.",
    };
  }

  return {
    headline: "Within demo monitoring range",
    detail:
      "Placeholder metrics sit below the demo alert threshold. Keep recording sessions for longitudinal comparison.",
    severity: "routine",
    recommendation:
      "Maintain regular follow-ups with your care team as you would today; use TremorTracker only as an adjunct to professional care.",
  };
}
