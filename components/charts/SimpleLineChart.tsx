type Point = { label: string; hz: number };

type SimpleLineChartProps = {
  title: string;
  subtitle?: string;
  points: Point[];
  concernThresholdHz?: number;
};

export function SimpleLineChart({
  title,
  subtitle,
  points,
  concernThresholdHz = 6,
}: SimpleLineChartProps) {
  const w = 560;
  const h = 220;
  const pad = { top: 24, right: 16, bottom: 36, left: 44 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const values = points.map((p) => p.hz);
  const minV = Math.min(...values, concernThresholdHz) * 0.85;
  const maxV = Math.max(...values, concernThresholdHz) * 1.08;

  const x = (i: number) => pad.left + (i / Math.max(points.length - 1, 1)) * innerW;
  const y = (v: number) => pad.top + innerH - ((v - minV) / (maxV - minV || 1)) * innerH;

  const lineD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(p.hz).toFixed(1)}`)
    .join(" ");

  const threshY = y(concernThresholdHz);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
        {subtitle ? (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        ) : null}
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full max-h-[280px] text-teal-600"
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id="ttFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgb(13 148 136)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="rgb(13 148 136)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line
          x1={pad.left}
          x2={pad.left + innerW}
          y1={threshY}
          y2={threshY}
          stroke="rgb(239 68 68)"
          strokeDasharray="6 6"
          strokeWidth={1}
          opacity={0.85}
        />
        <text
          x={pad.left + innerW}
          y={threshY - 6}
          textAnchor="end"
          className="fill-red-500 text-[10px] font-medium"
        >
          Demo threshold {concernThresholdHz} Hz
        </text>

        <path
          d={`${lineD} L ${x(points.length - 1)} ${pad.top + innerH} L ${x(0)} ${pad.top + innerH} Z`}
          fill="url(#ttFill)"
          className="text-teal-600"
        />
        <path d={lineD} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />

        {points.map((p, i) => (
          <g key={p.label}>
            <circle cx={x(i)} cy={y(p.hz)} r={4} fill="rgb(13 148 136)" />
            <text
              x={x(i)}
              y={h - 10}
              textAnchor="middle"
              className="fill-slate-500 text-[10px]"
            >
              {p.label}
            </text>
          </g>
        ))}

        <text x={8} y={pad.top + innerH / 2} className="fill-slate-500 text-[10px]" transform={`rotate(-90 8 ${pad.top + innerH / 2})`}>
          Hz (placeholder)
        </text>
      </svg>
    </div>
  );
}
