type Bar = { label: string; hz: number };

type SimpleBarChartProps = {
  title: string;
  subtitle?: string;
  bars: Bar[];
};

export function SimpleBarChart({ title, subtitle, bars }: SimpleBarChartProps) {
  const w = 560;
  const h = 240;
  const pad = { top: 24, right: 16, bottom: 48, left: 44 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const maxV = Math.max(...bars.map((b) => b.hz), 1) * 1.15;
  const barGap = 0.22;
  const barW = innerW / bars.length;
  const usableW = barW * (1 - barGap);

  const y = (v: number) => pad.top + innerH - (v / maxV) * innerH;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
        {subtitle ? (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        ) : null}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-h-[300px]" role="img" aria-label={title}>
        {bars.map((b, i) => {
          const x0 = pad.left + i * barW + (barW - usableW) / 2;
          const bh = innerH - (y(b.hz) - pad.top);
          const fill =
            i === bars.length - 1 ? "rgb(13 148 136)" : "rgb(148 163 184)";
          return (
            <g key={b.label}>
              <rect x={x0} y={y(b.hz)} width={usableW} height={bh} rx={6} fill={fill} opacity={0.92} />
              <text
                x={x0 + usableW / 2}
                y={y(b.hz) - 8}
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-medium dark:fill-slate-200"
              >
                {b.hz.toFixed(1)} Hz
              </text>
              <text
                x={x0 + usableW / 2}
                y={h - 18}
                textAnchor="middle"
                className="fill-slate-500 text-[10px]"
              >
                {b.label}
              </text>
            </g>
          );
        })}
        <text x={8} y={pad.top + innerH / 2} className="fill-slate-500 text-[10px]" transform={`rotate(-90 8 ${pad.top + innerH / 2})`}>
          Hz (placeholder)
        </text>
      </svg>
    </div>
  );
}
