import {
  ArrowDownRight,
  ArrowUpRight,
  CircleDot,
  Coins,
  Diamond,
  Flame,
  Fuel,
  Gem,
  Package,
  Ship,
  type LucideIcon,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BARREL_LITRES } from "@/lib/api/commodities";
import { formatINR, formatNumber, formatPctValue, formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type {
  ChangePeriod,
  CommodityCategory,
  CommodityId,
  CommodityQuote,
  CommoditySparkPoint,
} from "@/types/market";

const ICONS: Record<CommodityId, LucideIcon> = {
  gold: Coins,
  silver: Gem,
  platinum: Diamond,
  palladium: CircleDot,
  copper: Package,
  wti: Fuel,
  brent: Ship,
  natgas: Flame,
};

const ACCENTS: Record<CommodityId, string> = {
  gold: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  silver: "bg-slate-500/12 text-slate-600 dark:text-slate-300",
  platinum: "bg-sky-500/12 text-sky-600 dark:text-sky-400",
  palladium: "bg-violet-500/12 text-violet-600 dark:text-violet-400",
  copper: "bg-orange-500/12 text-orange-600 dark:text-orange-400",
  wti: "bg-stone-500/12 text-stone-700 dark:text-stone-300",
  brent: "bg-zinc-500/12 text-zinc-700 dark:text-zinc-300",
  natgas: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-400",
};

const CATEGORY_LABEL: Record<CommodityCategory, string> = {
  precious: "Precious metal",
  base: "Industrial metal",
  energy: "Energy",
};

function formatUsd(value: number, unit: string) {
  return `$${formatNumber(value, { decimals: value < 10 ? 3 : 2 })}/${unit}`;
}

function secondaryLine(quote: CommodityQuote) {
  switch (quote.id) {
    case "gold":
      return `${formatINR(quote.priceInr / 10, { decimals: true })}/g metal value`;
    case "silver":
      return `${formatINR(quote.priceInr / 100, { decimals: true })}/10g`;
    case "platinum":
    case "palladium":
      return `${formatINR(quote.priceInr / 10, { decimals: true })}/g`;
    case "copper":
      return `Industrial metal · ${quote.note ?? "COMEX"}`;
    case "wti":
    case "brent":
      return `≈ ${formatINR(quote.priceInr / BARREL_LITRES, { decimals: true })}/litre crude`;
    case "natgas":
      return quote.note ?? "Henry Hub benchmark";
    default:
      return quote.note ?? "";
  }
}

function ChangeBadge({ percent, period }: { percent: number; period?: ChangePeriod }) {
  const up = percent >= 0;
  return (
    <Badge variant={up ? "success" : "destructive"} className="shrink-0 gap-0.5">
      {up ? (
        <ArrowUpRight className="h-3 w-3" aria-hidden />
      ) : (
        <ArrowDownRight className="h-3 w-3" aria-hidden />
      )}
      <span className="tabular-nums">
        {up ? "+" : ""}
        {formatPctValue(percent)}
      </span>
      {period ? <span className="font-normal opacity-70">{period}</span> : null}
    </Badge>
  );
}

function Sparkline({ points, positive }: { points: CommoditySparkPoint[]; positive: boolean }) {
  const color = positive ? "var(--success)" : "var(--destructive)";
  return (
    <div className="mt-3 h-12 w-full" aria-hidden="true">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={points} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            fill={color}
            fillOpacity={0.12}
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChangeChips({ quote }: { quote: CommodityQuote }) {
  const changes = quote.changes?.filter((change) => change.period !== quote.changePeriod) ?? [];
  if (!changes.length) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {changes.map((change) => (
        <span
          key={change.period}
          className={cn(
            "rounded-md bg-muted px-1.5 py-0.5 text-[11px] tabular-nums",
            change.percent >= 0 ? "text-success" : "text-destructive",
          )}
        >
          {change.period} {change.percent >= 0 ? "+" : ""}
          {formatPctValue(change.percent)}
        </span>
      ))}
    </div>
  );
}

export function CommodityCard({ quote }: { quote: CommodityQuote }) {
  const Icon = ICONS[quote.id];
  const positive = (quote.changePercent ?? 0) >= 0;

  return (
    <Card className="flex flex-col p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg",
              ACCENTS[quote.id],
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="font-display text-sm font-semibold leading-tight">{quote.name}</p>
            <p className="text-xs text-muted-foreground">{CATEGORY_LABEL[quote.category]}</p>
          </div>
        </div>
        {typeof quote.changePercent === "number" ? (
          <ChangeBadge percent={quote.changePercent} period={quote.changePeriod} />
        ) : null}
      </div>

      <div className="mt-4">
        <p className="font-display text-2xl font-semibold tracking-tight tabular-nums">
          {formatINR(quote.priceInr)}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          per {quote.unit} · {formatUsd(quote.priceUsd, quote.usdUnit)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{secondaryLine(quote)}</p>
      </div>

      {quote.spark && quote.spark.length > 1 ? (
        <Sparkline points={quote.spark} positive={positive} />
      ) : null}

      <ChangeChips quote={quote} />

      <p className="mt-auto pt-3 text-[11px] text-muted-foreground">
        Updated {formatRelativeTime(quote.updatedAt)}
      </p>
    </Card>
  );
}
