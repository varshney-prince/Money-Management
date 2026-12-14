import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Coins,
  Fuel,
  Gem,
  Info,
  RefreshCw,
  Scale,
  WifiOff,
} from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Disclaimer } from "@/components/common/disclaimer";
import { EmptyState } from "@/components/common/empty-state";
import { CardsSkeleton } from "@/components/common/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CommodityCard } from "@/features/commodities/commodity-card";
import { useCommodityQuotes } from "@/hooks/use-commodity-quotes";
import { formatINR, formatNumber, formatPctValue, formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CommodityCategory, CommodityQuote } from "@/types/market";

type Filter = "all" | CommodityCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "precious", label: "Precious" },
  { value: "energy", label: "Energy" },
  { value: "base", label: "Base metal" },
];

function changeHint(quote?: CommodityQuote) {
  if (!quote || typeof quote.changePercent !== "number") return undefined;
  return `${quote.changePercent >= 0 ? "+" : ""}${formatPctValue(quote.changePercent)} ${quote.changePeriod ?? ""}`.trim();
}

function ChangeTone(quote?: CommodityQuote) {
  if (!quote || typeof quote.changePercent !== "number") return "default" as const;
  return quote.changePercent >= 0 ? ("positive" as const) : ("negative" as const);
}

function CommodityGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="p-4">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-9 w-9 rounded-lg" />
            <div className="space-y-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
          <Skeleton className="mt-4 h-7 w-32" />
          <Skeleton className="mt-2 h-3 w-40" />
          <Skeleton className="mt-4 h-12 w-full" />
        </Card>
      ))}
    </div>
  );
}

export function CommodityRatesPage() {
  const { snapshot, isLoading, isRefreshing, isStale, isOnline, error, refresh } =
    useCommodityQuotes();
  const [filter, setFilter] = useState<Filter>("all");

  const quotes = snapshot?.quotes ?? [];
  const visibleQuotes =
    filter === "all" ? quotes : quotes.filter((quote) => quote.category === filter);
  const gold = quotes.find((quote) => quote.id === "gold");
  const silver = quotes.find((quote) => quote.id === "silver");
  const wti = quotes.find((quote) => quote.id === "wti");

  const status = !isOnline
    ? { label: "Offline", variant: "destructive" as const }
    : !snapshot
      ? error
        ? { label: "Unavailable", variant: "destructive" as const }
        : { label: "Connecting", variant: "secondary" as const }
      : isStale
        ? { label: "Stale data", variant: "warning" as const }
        : error
          ? { label: "Cached", variant: "warning" as const }
          : { label: "Live", variant: "success" as const };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Markets"
        title="Commodity rates"
        description="Gold, silver, energy aur metals ke international spot rates — INR mein converted. Ye educational reference hai, MCX/IBJA domestic quote nahi."
        actions={
          <Button variant="outline" onClick={refresh} disabled={isRefreshing}>
            <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} aria-hidden />
            {isRefreshing ? "Refreshing…" : "Refresh"}
          </Button>
        }
      />

      <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge variant={status.variant}>
            {!isOnline ? <WifiOff className="h-3 w-3" aria-hidden /> : null}
            {status.label}
          </Badge>
          <span className="text-muted-foreground">
            International spot · USD → INR
            {snapshot ? ` ₹${formatNumber(snapshot.usdInr, { decimals: 2 })}` : ""}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground" aria-live="polite">
            {snapshot
              ? `Updated ${formatRelativeTime(snapshot.fetchedAt)}`
              : isRefreshing
                ? "Rates fetch ho rahe hain…"
                : "Abhi update nahi hua"}
          </span>
        </div>
      </Card>

      {error && snapshot ? (
        <Card className="flex items-start gap-3 border-warning/30 bg-warning/5 p-3 text-sm">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
          <div>
            <p className="font-medium">Rates update nahi ho paye</p>
            <p className="text-muted-foreground">
              Cached data dikh raha hai. {error}
            </p>
          </div>
        </Card>
      ) : null}

      {snapshot?.staleSources?.length ? (
        <p className="text-xs text-muted-foreground">
          Partial data · unavailable: {snapshot.staleSources.join(", ")}
        </p>
      ) : null}

      {isLoading && !snapshot ? (
        <>
          <CardsSkeleton count={4} />
          <CommodityGridSkeleton />
        </>
      ) : snapshot ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Gold 24K"
              value={gold ? formatINR(gold.priceInr) : "—"}
              hint={gold ? `per 10g · ${changeHint(gold) ?? "change unavailable"}` : undefined}
              icon={Coins}
              tone={ChangeTone(gold)}
            />
            <StatCard
              label="Silver"
              value={silver ? formatINR(silver.priceInr) : "—"}
              hint={silver ? `per kg · ${changeHint(silver) ?? "change unavailable"}` : undefined}
              icon={Gem}
              tone={ChangeTone(silver)}
            />
            <StatCard
              label="WTI Crude"
              value={wti ? formatINR(wti.priceInr) : "—"}
              hint={wti ? `per barrel · ${changeHint(wti) ?? "change unavailable"}` : undefined}
              icon={Fuel}
              tone={ChangeTone(wti)}
            />
            <StatCard
              label="USD / INR"
              value={`₹${formatNumber(snapshot.usdInr, { decimals: 2 })}`}
              hint="US dollar → Indian rupee"
              icon={Scale}
            />
          </div>

          {snapshot.goldPurities?.length ? (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Gold purity rates</CardTitle>
                <CardDescription>
                  24K, 22K aur 18K ka indicative metal value — making charges, GST aur import
                  duty extra.
                  {snapshot.goldSilverRatio
                    ? ` Gold/silver ratio ${formatNumber(snapshot.goldSilverRatio, { decimals: 1 })}.`
                    : ""}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-2 sm:grid-cols-3">
                {snapshot.goldPurities.map((purity) => (
                  <div
                    key={purity.label}
                    className="rounded-lg border border-border bg-muted/30 p-3"
                  >
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{purity.label}</span>
                      <span>{purity.purity}</span>
                    </div>
                    <p className="mt-1 font-display text-lg font-semibold tracking-tight tabular-nums">
                      {formatINR(purity.per10Gram)}
                      <span className="text-xs font-normal text-muted-foreground">/10g</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatINR(purity.perGram, { decimals: true })}/g
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex flex-wrap gap-1 rounded-lg bg-muted p-1"
              role="tablist"
              aria-label="Commodity categories"
            >
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.value}
                  onClick={() => setFilter(item.value)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    filter === item.value
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {visibleQuotes.length} of {quotes.length} commodities
            </p>
          </div>

          {visibleQuotes.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleQuotes.map((quote) => (
                <CommodityCard key={quote.id} quote={quote} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Gem}
              title="Is category mein abhi data nahi"
              description="Doosri category chunein ya refresh karein."
              action={
                <Button variant="outline" onClick={() => setFilter("all")}>
                  Show all
                </Button>
              }
            />
          )}

          <Card className="border-info/20 bg-info/5 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-info" aria-hidden />
              <div className="space-y-1.5 text-sm">
                <p className="font-medium">Rate kaise samjhein?</p>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">Spot vs MCX/IBJA:</span> Ye
                  international spot ya dealer-indicative rates hain. Indian jewellery price
                  mein import duty, GST aur making charges add hote hain.
                </p>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">USD/INR:</span> Rupee kamzor ho
                  to same global price ka INR value badh jaata hai.
                </p>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">Weekend:</span> Commodity
                  futures markets closed rehte hain, isliye last traded price dikh sakta hai.
                </p>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/compare">
                Gold vs stocks compare karein <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/library">Asset allocation glossary</Link>
            </Button>
          </div>

          <Card className="p-4 text-xs text-muted-foreground">
            <p>
              Sources:{" "}
              <a
                href="https://standardbullion.com"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                Standard Bullion
              </a>{" "}
              (precious metals),{" "}
              <a
                href="https://gold-api.com"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                Gold API
              </a>{" "}
              (USD/INR),{" "}
              <a
                href="https://aurumrates.com"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                AurumRates
              </a>{" "}
              (futures via Yahoo Finance). International spot/dealer-indicative rates; MCX,
              BSE ya IBJA domestic prices nahi. Import duty, GST aur making charges include
              nahi hain.
            </p>
          </Card>

          <Disclaimer />
        </>
      ) : (
        <EmptyState
          icon={WifiOff}
          title="Live rates load nahi ho paye"
          description={
            error
              ? `${error} Internet connection aur API availability check karein.`
              : "Thodi der baad retry karein."
          }
          action={
            <Button onClick={refresh}>
              <RefreshCw className="h-4 w-4" /> Retry
            </Button>
          }
        />
      )}

      {!snapshot ? <Disclaimer /> : null}
    </div>
  );
}
