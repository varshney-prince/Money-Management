import type { MetricFormat } from "@/types/content";
import {
  formatCompactINR,
  formatINR,
  formatNumber,
  formatPctValue,
} from "./format";

export function formatMetric(value: number, format: MetricFormat): string {
  if (!Number.isFinite(value)) return "—";
  switch (format) {
    case "inr":
      return formatINR(value);
    case "inr-compact":
      return formatCompactINR(value);
    case "percent":
      return formatPctValue(value, 2);
    case "years":
      return `${formatNumber(value, { decimals: 1 })} yrs`;
    case "ratio":
      return `${formatNumber(value, { decimals: 2 })}x`;
    default:
      return formatNumber(value);
  }
}
