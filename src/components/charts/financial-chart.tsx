import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { CalcSeries, MetricFormat } from "@/types/content";
import { formatCompactINR, formatINR, formatNumber, formatPercent } from "@/lib/format";

export const CHART_COLORS = [
  "#10b981",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#14b8a6",
  "#ec4899",
  "#64748b",
];

function formatValue(value: number, format: MetricFormat) {
  switch (format) {
    case "inr":
      return formatINR(value);
    case "inr-compact":
      return formatCompactINR(value);
    case "percent":
      return formatPercent(value / 100, 2);
    case "years":
      return `${formatNumber(value, { decimals: 1 })} yrs`;
    case "ratio":
      return formatNumber(value, { decimals: 2 });
    default:
      return formatNumber(value);
  }
}

interface FinancialChartProps {
  series: CalcSeries;
  height?: number;
  valueFormat?: MetricFormat;
}

export function FinancialChart({ series, height = 300, valueFormat = "inr" }: FinancialChartProps) {
  const common = {
    data: series.data,
    margin: { top: 8, right: 8, left: 0, bottom: 0 },
  };

  const axis = (
    <>
      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
      <XAxis
        dataKey={series.xKey}
        tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
        tickLine={false}
        axisLine={{ stroke: "var(--border)" }}
        minTickGap={16}
      />
      <YAxis
        tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
        tickLine={false}
        axisLine={false}
        width={64}
        tickFormatter={(v: number) =>
          valueFormat === "percent"
            ? `${Math.round(v)}%`
            : formatCompactINR(v)
        }
      />
      <Tooltip
        contentStyle={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          fontSize: 12,
          color: "var(--foreground)",
        }}
        labelStyle={{ color: "var(--muted-foreground)" }}
        formatter={(value, name) =>
          [formatValue(Number(value ?? 0), valueFormat), String(name ?? "")] as [string, string]
        }
      />
      <Legend wrapperStyle={{ fontSize: 12 }} />
    </>
  );

  if (series.type === "bar") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart {...common}>
          {axis}
          {series.series.map((s, i) => (
            <Bar
              key={s.dataKey}
              dataKey={s.dataKey}
              name={s.label}
              fill={CHART_COLORS[(s.colorKey ?? i) % CHART_COLORS.length]}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (series.type === "line") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart {...common}>
          {axis}
          {series.series.map((s, i) => (
            <Line
              key={s.dataKey}
              type="monotone"
              dataKey={s.dataKey}
              name={s.label}
              stroke={CHART_COLORS[(s.colorKey ?? i) % CHART_COLORS.length]}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart {...common}>
        <defs>
          {series.series.map((s, i) => {
            const color = CHART_COLORS[(s.colorKey ?? i) % CHART_COLORS.length];
            return (
              <linearGradient key={s.dataKey} id={`grad-${s.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            );
          })}
        </defs>
        {axis}
        {series.series.map((s, i) => {
          const color = CHART_COLORS[(s.colorKey ?? i) % CHART_COLORS.length];
          return (
            <Area
              key={s.dataKey}
              type="monotone"
              dataKey={s.dataKey}
              name={s.label}
              stroke={color}
              strokeWidth={2}
              fill={`url(#grad-${s.dataKey})`}
            />
          );
        })}
      </AreaChart>
    </ResponsiveContainer>
  );
}
