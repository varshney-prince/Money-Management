const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inrDecimal = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberIN = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Format a rupee amount using Indian digit grouping. */
export function formatINR(value: number, opts: { decimals?: boolean } = {}) {
  if (!Number.isFinite(value)) return "₹0";
  const whole = Math.round(value);
  if (opts.decimals && Math.abs(value) < 10_000) {
    return inrDecimal.format(value);
  }
  return inr.format(whole);
}

/** Compact Indian format: ₹1.5 L, ₹2.3 Cr, ₹45,000. */
export function formatCompactINR(value: number) {
  if (!Number.isFinite(value)) return "₹0";
  const sign = value < 0 ? "-" : "";
  const abs = Math.abs(value);
  if (abs >= 1_00_00_000) return `${sign}₹${trim(abs / 1_00_00_000)} Cr`;
  if (abs >= 1_00_000) return `${sign}₹${trim(abs / 1_00_000)} L`;
  if (abs >= 1_000) return `${sign}₹${trim(abs / 1_000)} K`;
  return `${sign}₹${numberIN.format(abs)}`;
}

function trim(n: number) {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

/** Format a plain number with Indian grouping. */
export function formatNumber(value: number, opts: { decimals?: number } = {}) {
  if (!Number.isFinite(value)) return "0";
  if (opts.decimals && opts.decimals > 0) {
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: opts.decimals,
      maximumFractionDigits: opts.decimals,
    }).format(value);
  }
  return numberIN.format(value);
}

/** Format a ratio/fraction (0.12) as a percentage string. */
export function formatPercent(fraction: number, digits = 2) {
  if (!Number.isFinite(fraction)) return "0%";
  const pct = fraction * 100;
  return `${pct.toFixed(digits).replace(/\.0+$/, "")}%`;
}

/** Format an already-percentage number (12) as "12%". */
export function formatPctValue(pct: number, digits = 2) {
  if (!Number.isFinite(pct)) return "0%";
  return `${pct.toFixed(digits).replace(/\.0+$/, "")}%`;
}

export function formatDate(value: string | number | Date, locale = "en-IN") {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatRelativeTime(value: string | number | Date, now = Date.now()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const minutes = Math.floor(Math.max(0, now - date.getTime()) / 60_000);
  if (minutes < 1) return "abhi";
  if (minutes < 60) return `${minutes} min pehle`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ghante pehle`;
  return `${Math.floor(hours / 24)} din pehle`;
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

/** Indian locale number input parsing. */
export function parseNumberInput(raw: string): number {
  const cleaned = raw.replace(/[₹,\s]/g, "");
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : 0;
}
