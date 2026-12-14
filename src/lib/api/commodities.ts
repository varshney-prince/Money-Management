import { z } from "zod";
import type {
  ChangePeriod,
  CommodityChange,
  CommodityId,
  CommodityQuote,
  CommoditySnapshot,
  CommoditySparkPoint,
  GoldPurity,
} from "@/types/market";

const TROY_OUNCE_GRAMS = 31.1034768;
const POUNDS_PER_KG = 2.2046226218;
export const BARREL_LITRES = 158.987294928;

const STANDARD_BULLION_URL = "https://standardbullion.com/spot-prices.json";
const GOLD_API_FX_URL = "https://api.gold-api.com/price/XAU/INR";
const FX_FALLBACK_URL = "https://open.er-api.com/v6/latest/USD";
const CACHE_KEY = "mm.commodities.snapshot.v1";
export const CACHE_TTL_MS = 4 * 60_000;
export const STALE_AFTER_MS = 15 * 60_000;

const standardBullionMetalSchema = z.object({
  symbol: z.string(),
  name: z.string(),
  ask: z.number().positive(),
  bid: z.number().positive(),
  open: z.number().positive().optional(),
  changeToday: z
    .object({
      amount: z.number(),
      percent: z.number(),
    })
    .optional(),
  changes: z
    .object({
      "1w": z.number().optional(),
      "1m": z.number().optional(),
      "1y": z.number().optional(),
    })
    .optional(),
});

const standardBullionSchema = z.object({
  updated: z.string(),
  metals: z.array(standardBullionMetalSchema),
});

const goldApiSchema = z.object({
  currency: z.string(),
  exchangeRate: z.number().positive(),
  price: z.number().positive(),
  symbol: z.string(),
  updatedAt: z.string(),
});

const fxFallbackSchema = z.object({
  result: z.literal("success"),
  time_last_update_utc: z.string().optional(),
  rates: z.object({ INR: z.number().positive() }),
});

const chartSchema = z.object({
  symbol: z.string(),
  currency: z.string(),
  regularMarketPrice: z.number().positive(),
  timestamps: z.array(z.number()),
  closes: z.array(z.number().nullable()),
});

export type StandardBullionPayload = z.infer<typeof standardBullionSchema>;
export type ChartPayload = z.infer<typeof chartSchema>;

export interface FuturesConfig {
  id: CommodityId;
  symbol: string;
  name: string;
  category: "base" | "energy";
  unit: string;
  usdUnit: string;
  convert: (usd: number, usdInr: number) => number;
  note: string;
}

type MetalConfig = {
  id: CommodityId;
  name: string;
  category: "precious";
  unit: string;
  convert: (usdPerOunce: number, usdInr: number) => number;
};

type MetalSymbol = "XAU" | "XAG" | "XPT" | "XPD";

export function usdPerOunceToInrPer10g(usdPerOunce: number, usdInr: number) {
  return (usdPerOunce * usdInr * 10) / TROY_OUNCE_GRAMS;
}

export function usdPerOunceToInrPerKg(usdPerOunce: number, usdInr: number) {
  return (usdPerOunce * usdInr * 1000) / TROY_OUNCE_GRAMS;
}

export function usdPerPoundToInrPerKg(usdPerPound: number, usdInr: number) {
  return usdPerPound * usdInr * POUNDS_PER_KG;
}

const METAL_CONFIG: Record<MetalSymbol, MetalConfig> = {
  XAU: {
    id: "gold",
    name: "Gold",
    category: "precious",
    unit: "10g",
    convert: usdPerOunceToInrPer10g,
  },
  XAG: {
    id: "silver",
    name: "Silver",
    category: "precious",
    unit: "kg",
    convert: usdPerOunceToInrPerKg,
  },
  XPT: {
    id: "platinum",
    name: "Platinum",
    category: "precious",
    unit: "10g",
    convert: usdPerOunceToInrPer10g,
  },
  XPD: {
    id: "palladium",
    name: "Palladium",
    category: "precious",
    unit: "10g",
    convert: usdPerOunceToInrPer10g,
  },
};

export const FUTURES_CONFIG: FuturesConfig[] = [
  {
    id: "copper",
    symbol: "HG=F",
    name: "Copper",
    category: "base",
    unit: "kg",
    usdUnit: "lb",
    convert: usdPerPoundToInrPerKg,
    note: "COMEX copper",
  },
  {
    id: "wti",
    symbol: "CL=F",
    name: "WTI Crude",
    category: "energy",
    unit: "barrel",
    usdUnit: "barrel",
    convert: (usd, usdInr) => usd * usdInr,
    note: "US benchmark",
  },
  {
    id: "brent",
    symbol: "BZ=F",
    name: "Brent Crude",
    category: "energy",
    unit: "barrel",
    usdUnit: "barrel",
    convert: (usd, usdInr) => usd * usdInr,
    note: "Global benchmark",
  },
  {
    id: "natgas",
    symbol: "NG=F",
    name: "Natural Gas",
    category: "energy",
    unit: "MMBtu",
    usdUnit: "MMBtu",
    convert: (usd, usdInr) => usd * usdInr,
    note: "Henry Hub benchmark",
  },
];

const COMMODITY_ORDER: CommodityId[] = [
  "gold",
  "silver",
  "platinum",
  "palladium",
  "copper",
  "wti",
  "brent",
  "natgas",
];

function buildChanges(day?: number, rest?: { "1w"?: number; "1m"?: number; "1y"?: number }) {
  const changes: CommodityChange[] = [];
  if (typeof day === "number" && Number.isFinite(day)) {
    changes.push({ period: "1D", percent: day });
  }
  const restMap: [ChangePeriod, number | undefined][] = [
    ["1W", rest?.["1w"]],
    ["1M", rest?.["1m"]],
    ["1Y", rest?.["1y"]],
  ];
  for (const [period, percent] of restMap) {
    if (typeof percent === "number" && Number.isFinite(percent)) {
      changes.push({ period, percent });
    }
  }
  return changes;
}

export function deriveGoldPurities(pricePer10g24k: number): GoldPurity[] {
  const perGram24k = pricePer10g24k / 10;
  return [
    { label: "24K", purity: "999", factor: 1 },
    { label: "22K", purity: "916", factor: 22 / 24 },
    { label: "18K", purity: "750", factor: 18 / 24 },
  ].map(({ label, purity, factor }) => ({
    label: label as GoldPurity["label"],
    purity,
    perGram: perGram24k * factor,
    per10Gram: perGram24k * factor * 10,
  }));
}

export function buildMetalQuotes(payload: StandardBullionPayload, usdInr: number): CommodityQuote[] {
  return payload.metals.flatMap((metal) => {
    const config = METAL_CONFIG[metal.symbol as MetalSymbol];
    if (!config) return [];
    const mid = (metal.ask + metal.bid) / 2;
    if (!Number.isFinite(mid) || mid <= 0) return [];
    const changes = buildChanges(metal.changeToday?.percent, metal.changes);
    const primary = changes[0];
    return [
      {
        id: config.id,
        name: config.name,
        symbol: metal.symbol,
        category: config.category,
        priceUsd: mid,
        usdUnit: "oz",
        priceInr: config.convert(mid, usdInr),
        unit: config.unit,
        changePercent: primary?.percent,
        changePeriod: primary?.period,
        changes,
        source: "standardbullion" as const,
        updatedAt: payload.updated,
      },
    ];
  });
}

export function buildFutureQuote(
  config: FuturesConfig,
  chart: ChartPayload,
  usdInr: number,
): CommodityQuote {
  const spark = chart.timestamps.reduce<CommoditySparkPoint[]>((points, timestamp, index) => {
    const close = chart.closes[index];
    if (typeof close === "number" && Number.isFinite(close) && close > 0) {
      points.push({ t: timestamp * 1000, v: close });
    }
    return points;
  }, []);

  const current = chart.regularMarketPrice;
  const changes: CommodityChange[] = [];
  const previous = spark.length >= 2 ? spark[spark.length - 2].v : undefined;
  const first = spark[0]?.v;

  if (typeof previous === "number" && previous > 0) {
    changes.push({ period: "1D", percent: ((current - previous) / previous) * 100 });
  }
  if (spark.length >= 2 && typeof first === "number" && first > 0) {
    changes.push({ period: "1M", percent: ((current - first) / first) * 100 });
  }

  const primary = changes.find((change) => change.period === "1D") ?? changes[0];
  const lastTimestamp = chart.timestamps[chart.timestamps.length - 1];

  return {
    id: config.id,
    name: config.name,
    symbol: chart.symbol,
    category: config.category,
    priceUsd: current,
    usdUnit: config.usdUnit,
    priceInr: config.convert(current, usdInr),
    unit: config.unit,
    changePercent: primary?.percent,
    changePeriod: primary?.period,
    changes,
    spark,
    source: "aurumrates",
    updatedAt: lastTimestamp
      ? new Date(lastTimestamp * 1000).toISOString()
      : new Date().toISOString(),
    note: config.note,
  };
}

export function buildCommoditySnapshot(input: {
  metals?: StandardBullionPayload | null;
  futures?: { config: FuturesConfig; chart: ChartPayload }[];
  usdInr: number;
  fetchedAt?: string;
  staleSources?: string[];
}): CommoditySnapshot {
  const metalQuotes = input.metals ? buildMetalQuotes(input.metals, input.usdInr) : [];
  const futureQuotes = (input.futures ?? []).map(({ config, chart }) =>
    buildFutureQuote(config, chart, input.usdInr),
  );
  const quotes = [...metalQuotes, ...futureQuotes].sort(
    (a, b) => COMMODITY_ORDER.indexOf(a.id) - COMMODITY_ORDER.indexOf(b.id),
  );

  const gold = quotes.find((quote) => quote.id === "gold");
  const silver = quotes.find((quote) => quote.id === "silver");
  const staleSources = input.staleSources?.filter(Boolean);

  return {
    quotes,
    usdInr: input.usdInr,
    goldPurities: gold ? deriveGoldPurities(gold.priceInr) : undefined,
    goldSilverRatio: gold && silver ? gold.priceUsd / silver.priceUsd : undefined,
    fetchedAt: input.fetchedAt ?? new Date().toISOString(),
    staleSources: staleSources?.length ? staleSources : undefined,
  };
}

async function fetchJson(url: string, signal?: AbortSignal): Promise<unknown> {
  const response = await fetch(url, {
    signal,
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Source request failed (${response.status})`);
  }
  return response.json();
}

async function fetchMetalsPayload(signal?: AbortSignal): Promise<StandardBullionPayload> {
  const parsed = standardBullionSchema.safeParse(await fetchJson(STANDARD_BULLION_URL, signal));
  if (!parsed.success) throw new Error("Invalid metals response");
  const known = parsed.data.metals.some((metal) => metal.symbol in METAL_CONFIG);
  if (!known) throw new Error("No precious metals in response");
  return parsed.data;
}

async function fetchFuturesPayloads(
  signal?: AbortSignal,
): Promise<{ futures: { config: FuturesConfig; chart: ChartPayload }[]; failed: string[] }> {
  const results = await Promise.allSettled(
    FUTURES_CONFIG.map(async (config) => {
      const url = `https://aurumrates.com/api/chart?symbol=${encodeURIComponent(config.symbol)}&range=1mo&interval=1d`;
      const parsed = chartSchema.safeParse(await fetchJson(url, signal));
      if (!parsed.success) throw new Error(`Invalid ${config.symbol} response`);
      return { config, chart: parsed.data };
    }),
  );

  const futures: { config: FuturesConfig; chart: ChartPayload }[] = [];
  const failed: string[] = [];
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      futures.push(result.value);
    } else {
      failed.push(FUTURES_CONFIG[index].name);
    }
  });

  if (!futures.length) throw new Error("Futures data unavailable");
  return { futures, failed };
}

export async function fetchUsdInr(signal?: AbortSignal) {
  try {
    const goldApi = goldApiSchema.safeParse(await fetchJson(GOLD_API_FX_URL, signal));
    if (!goldApi.success || goldApi.data.currency !== "INR") {
      throw new Error("Invalid USD/INR response");
    }
    return { usdInr: goldApi.data.exchangeRate, updatedAt: goldApi.data.updatedAt };
  } catch (error) {
    if (signal?.aborted) throw error;
    const fallback = fxFallbackSchema.safeParse(await fetchJson(FX_FALLBACK_URL, signal));
    if (!fallback.success) {
      throw new Error("USD/INR rate unavailable", { cause: error });
    }
    const parsedDate = fallback.data.time_last_update_utc
      ? Date.parse(fallback.data.time_last_update_utc)
      : Number.NaN;
    const updatedAt = Number.isFinite(parsedDate)
      ? new Date(parsedDate).toISOString()
      : new Date().toISOString();
    return { usdInr: fallback.data.rates.INR, updatedAt };
  }
}

export async function fetchCommoditySnapshot(signal?: AbortSignal): Promise<CommoditySnapshot> {
  const [metalsResult, fxResult, futuresResult] = await Promise.allSettled([
    fetchMetalsPayload(signal),
    fetchUsdInr(signal),
    fetchFuturesPayloads(signal),
  ]);

  if (signal?.aborted) throw new Error("Aborted");
  if (fxResult.status === "rejected") {
    throw new Error("USD/INR rate abhi available nahi hai.");
  }

  const staleSources: string[] = [];
  if (metalsResult.status === "rejected") staleSources.push("Standard Bullion");
  if (futuresResult.status === "rejected") {
    staleSources.push("AurumRates futures");
  } else {
    staleSources.push(...futuresResult.value.failed);
  }

  const snapshot = buildCommoditySnapshot({
    metals: metalsResult.status === "fulfilled" ? metalsResult.value : null,
    futures: futuresResult.status === "fulfilled" ? futuresResult.value.futures : [],
    usdInr: fxResult.value.usdInr,
    staleSources,
  });

  if (!snapshot.quotes.length) {
    throw new Error("Live commodity data abhi available nahi hai.");
  }
  return snapshot;
}

function isCommoditySnapshot(value: unknown): value is CommoditySnapshot {
  if (!value || typeof value !== "object") return false;
  const snapshot = value as Partial<CommoditySnapshot>;
  if (!Array.isArray(snapshot.quotes)) return false;
  if (typeof snapshot.usdInr !== "number" || !Number.isFinite(snapshot.usdInr)) return false;
  if (typeof snapshot.fetchedAt !== "string" || Number.isNaN(Date.parse(snapshot.fetchedAt))) {
    return false;
  }
  return snapshot.quotes.every((quote) => {
    if (!quote || typeof quote !== "object") return false;
    return (
      typeof quote.id === "string" &&
      typeof quote.priceInr === "number" &&
      Number.isFinite(quote.priceInr) &&
      typeof quote.updatedAt === "string"
    );
  });
}

export function readCommodityCache(): CommoditySnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isCommoditySnapshot(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeCommodityCache(snapshot: CommoditySnapshot) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    return;
  }
}

export function clearCommodityCache() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CACHE_KEY);
  } catch {
    return;
  }
}

export function isCacheFresh(snapshot: CommoditySnapshot, now = Date.now()) {
  const fetchedAt = Date.parse(snapshot.fetchedAt);
  return Number.isFinite(fetchedAt) && now - fetchedAt < CACHE_TTL_MS;
}
